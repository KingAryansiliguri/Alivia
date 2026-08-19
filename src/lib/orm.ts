import { DatabaseSync } from "node:sqlite";
import fs from "fs";
import path from "path";

export function makeId() {
  return `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

const DATE_FIELDS = new Set([
  "lastLoginAt",
  "createdAt",
  "updatedAt",
  "expiresAt",
  "admissionDate",
  "joiningDate",
  "startedAt",
  "reviewedAt",
  "dueDate",
  "paidAt",
  "date",
  "endDate",
  "markedAt",
  "submittedAt",
  "startAt",
  "endAt",
  "issueDate",
]);

const BOOL_FIELDS = new Set([
  "isActive",
  "featured",
  "isPublished",
  "isPinned",
  "isRead",
  "used",
]);

type Rel =
  | { kind: "belongsTo"; table: string; fk: string }
  | { kind: "hasOne"; table: string; fk: string }
  | { kind: "hasMany"; table: string; fk: string };

const RELS: Record<string, Record<string, Rel>> = {
  User: {
    student: { kind: "hasOne", table: "Student", fk: "userId" },
    teacher: { kind: "hasOne", table: "Teacher", fk: "userId" },
    staff: { kind: "hasOne", table: "Staff", fk: "userId" },
    notifications: { kind: "hasMany", table: "Notification", fk: "userId" },
    sentMessages: { kind: "hasMany", table: "Message", fk: "fromId" },
    recvMessages: { kind: "hasMany", table: "Message", fk: "toId" },
    auditLogs: { kind: "hasMany", table: "AuditLog", fk: "userId" },
    passwordResets: { kind: "hasMany", table: "PasswordReset", fk: "userId" },
    enquiriesHandled: { kind: "hasMany", table: "Enquiry", fk: "assignedTo" },
  },
  Student: {
    user: { kind: "belongsTo", table: "User", fk: "userId" },
    course: { kind: "belongsTo", table: "Course", fk: "courseId" },
    feeAccount: { kind: "hasOne", table: "FeeAccount", fk: "studentId" },
    enrollments: { kind: "hasMany", table: "Enrollment", fk: "studentId" },
    certificates: { kind: "hasMany", table: "Certificate", fk: "studentId" },
    attendances: { kind: "hasMany", table: "Attendance", fk: "studentId" },
    submissions: { kind: "hasMany", table: "AssignmentSubmission", fk: "studentId" },
    examAttempts: { kind: "hasMany", table: "ExamAttempt", fk: "studentId" },
  },
  Teacher: {
    user: { kind: "belongsTo", table: "User", fk: "userId" },
    courses: { kind: "hasMany", table: "CourseTeacher", fk: "teacherId" },
    materials: { kind: "hasMany", table: "Material", fk: "teacherId" },
    assignments: { kind: "hasMany", table: "Assignment", fk: "teacherId" },
    exams: { kind: "hasMany", table: "Exam", fk: "teacherId" },
    classes: { kind: "hasMany", table: "ClassSession", fk: "teacherId" },
    attendancesMarked: { kind: "hasMany", table: "Attendance", fk: "markedById" },
  },
  Staff: { user: { kind: "belongsTo", table: "User", fk: "userId" } },
  Course: {
    students: { kind: "hasMany", table: "Student", fk: "courseId" },
    teachers: { kind: "hasMany", table: "CourseTeacher", fk: "courseId" },
    admissions: { kind: "hasMany", table: "Admission", fk: "courseId" },
    materials: { kind: "hasMany", table: "Material", fk: "courseId" },
    assignments: { kind: "hasMany", table: "Assignment", fk: "courseId" },
    exams: { kind: "hasMany", table: "Exam", fk: "courseId" },
    classes: { kind: "hasMany", table: "ClassSession", fk: "courseId" },
    enrollments: { kind: "hasMany", table: "Enrollment", fk: "courseId" },
    certificates: { kind: "hasMany", table: "Certificate", fk: "courseId" },
    feeAccounts: { kind: "hasMany", table: "FeeAccount", fk: "courseId" },
  },
  CourseTeacher: {
    course: { kind: "belongsTo", table: "Course", fk: "courseId" },
    teacher: { kind: "belongsTo", table: "Teacher", fk: "teacherId" },
  },
  Enrollment: {
    student: { kind: "belongsTo", table: "Student", fk: "studentId" },
    course: { kind: "belongsTo", table: "Course", fk: "courseId" },
  },
  Admission: { course: { kind: "belongsTo", table: "Course", fk: "courseId" } },
  FeeAccount: {
    student: { kind: "belongsTo", table: "Student", fk: "studentId" },
    course: { kind: "belongsTo", table: "Course", fk: "courseId" },
    installments: { kind: "hasMany", table: "Installment", fk: "feeAccountId" },
    payments: { kind: "hasMany", table: "Payment", fk: "feeAccountId" },
  },
  Installment: { feeAccount: { kind: "belongsTo", table: "FeeAccount", fk: "feeAccountId" } },
  Payment: { feeAccount: { kind: "belongsTo", table: "FeeAccount", fk: "feeAccountId" } },
  ClassSession: {
    course: { kind: "belongsTo", table: "Course", fk: "courseId" },
    teacher: { kind: "belongsTo", table: "Teacher", fk: "teacherId" },
    attendances: { kind: "hasMany", table: "Attendance", fk: "sessionId" },
  },
  Attendance: {
    student: { kind: "belongsTo", table: "Student", fk: "studentId" },
    session: { kind: "belongsTo", table: "ClassSession", fk: "sessionId" },
    markedBy: { kind: "belongsTo", table: "Teacher", fk: "markedById" },
  },
  Material: {
    course: { kind: "belongsTo", table: "Course", fk: "courseId" },
    teacher: { kind: "belongsTo", table: "Teacher", fk: "teacherId" },
  },
  Assignment: {
    course: { kind: "belongsTo", table: "Course", fk: "courseId" },
    teacher: { kind: "belongsTo", table: "Teacher", fk: "teacherId" },
    submissions: { kind: "hasMany", table: "AssignmentSubmission", fk: "assignmentId" },
  },
  AssignmentSubmission: {
    assignment: { kind: "belongsTo", table: "Assignment", fk: "assignmentId" },
    student: { kind: "belongsTo", table: "Student", fk: "studentId" },
  },
  Exam: {
    course: { kind: "belongsTo", table: "Course", fk: "courseId" },
    teacher: { kind: "belongsTo", table: "Teacher", fk: "teacherId" },
    attempts: { kind: "hasMany", table: "ExamAttempt", fk: "examId" },
  },
  ExamAttempt: {
    exam: { kind: "belongsTo", table: "Exam", fk: "examId" },
    student: { kind: "belongsTo", table: "Student", fk: "studentId" },
  },
  Certificate: {
    student: { kind: "belongsTo", table: "Student", fk: "studentId" },
    course: { kind: "belongsTo", table: "Course", fk: "courseId" },
  },
  Message: {
    from: { kind: "belongsTo", table: "User", fk: "fromId" },
    to: { kind: "belongsTo", table: "User", fk: "toId" },
  },
  Notification: { user: { kind: "belongsTo", table: "User", fk: "userId" } },
  Enquiry: { handler: { kind: "belongsTo", table: "User", fk: "assignedTo" } },
  AuditLog: { user: { kind: "belongsTo", table: "User", fk: "userId" } },
  PasswordReset: { user: { kind: "belongsTo", table: "User", fk: "userId" } },
};

const COMPOUND: Record<string, string[]> = {
  CourseTeacher: ["courseId", "teacherId"],
  Enrollment: ["studentId", "courseId"],
  Attendance: ["studentId", "sessionId"],
  AssignmentSubmission: ["assignmentId", "studentId"],
  ExamAttempt: ["examId", "studentId"],
};

function hydrate(row: Record<string, unknown> | undefined) {
  if (!row) return row;
  const out: Record<string, unknown> = { ...row };
  for (const [k, v] of Object.entries(out)) {
    if (v == null) continue;
    if (BOOL_FIELDS.has(k)) out[k] = Boolean(v);
    else if (DATE_FIELDS.has(k) && typeof v === "string") out[k] = new Date(v);
  }
  return out;
}

function persist(value: unknown, key?: string): unknown {
  if (value === undefined) return undefined;
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "boolean") return value ? 1 : 0;
  if (key && DATE_FIELDS.has(key) && value) return new Date(value as string).toISOString();
  return value;
}

type Where = Record<string, unknown> | undefined;

export class Table {
  constructor(
    private raw: DatabaseSync,
    private table: string,
    private self: Orm
  ) {}

  private columns() {
    const rows = this.raw.prepare(`PRAGMA table_info(${this.table})`).all() as { name: string }[];
    return new Set(rows.map((r) => r.name));
  }

  private buildWhere(where: Where, alias = this.table): { sql: string; params: unknown[] } {
    if (!where || !Object.keys(where).length) return { sql: "", params: [] };
    const parts: string[] = [];
    const params: unknown[] = [];

    const addClause = (key: string, val: unknown) => {
      if (val === undefined) return;
      if (key === "OR" && Array.isArray(val)) {
        const inner: string[] = [];
        for (const item of val) {
          const sub = this.buildWhere(item as Where, alias);
          if (sub.sql) {
            inner.push(`(${sub.sql.replace(/^WHERE /, "")})`);
            params.push(...sub.params);
          }
        }
        if (inner.length) parts.push(`(${inner.join(" OR ")})`);
        return;
      }
      if (key === "AND" && Array.isArray(val)) {
        for (const item of val) {
          const sub = this.buildWhere(item as Where, alias);
          if (sub.sql) {
            parts.push(`(${sub.sql.replace(/^WHERE /, "")})`);
            params.push(...sub.params);
          }
        }
        return;
      }
      const rel = RELS[this.table]?.[key];
      if (rel && val && typeof val === "object" && !Array.isArray(val) && !(val instanceof Date)) {
        const related = this.self.table(rel.table).findMany({ where: val as Where });
        const ids = related.map((r) => (rel.kind === "belongsTo" ? r.id : r[rel.fk === key ? "id" : "id"]));
        if (rel.kind === "belongsTo") {
          const fks = related.map((r) => r.id);
          if (!fks.length) {
            parts.push("1=0");
            return;
          }
          parts.push(`${alias}.${rel.fk} IN (${fks.map(() => "?").join(",")})`);
          params.push(...fks);
          return;
        }
      }
      if (val && typeof val === "object" && !Array.isArray(val) && !(val instanceof Date)) {
        const obj = val as Record<string, unknown>;
        if ("contains" in obj) {
          parts.push(`${alias}.${key} LIKE ? COLLATE NOCASE`);
          params.push(`%${obj.contains}%`);
          return;
        }
        if ("in" in obj && Array.isArray(obj.in)) {
          if (!obj.in.length) {
            parts.push("1=0");
            return;
          }
          parts.push(`${alias}.${key} IN (${obj.in.map(() => "?").join(",")})`);
          params.push(...obj.in.map((v) => persist(v, key)));
          return;
        }
        if ("gte" in obj) {
          parts.push(`${alias}.${key} >= ?`);
          params.push(persist(obj.gte, key));
          return;
        }
        if ("lte" in obj) {
          parts.push(`${alias}.${key} <= ?`);
          params.push(persist(obj.lte, key));
          return;
        }
        if ("gt" in obj) {
          parts.push(`${alias}.${key} > ?`);
          params.push(persist(obj.gt, key));
          return;
        }
        if ("lt" in obj) {
          parts.push(`${alias}.${key} < ?`);
          params.push(persist(obj.lt, key));
          return;
        }
      }
      if (val === null) {
        parts.push(`${alias}.${key} IS NULL`);
        return;
      }
      parts.push(`${alias}.${key} = ?`);
      params.push(persist(val, key));
    };

    for (const [k, v] of Object.entries(where)) addClause(k, v);
    return { sql: parts.length ? `WHERE ${parts.join(" AND ")}` : "", params };
  }

  private orderSql(orderBy: unknown) {
    if (!orderBy) return "";
    const list = Array.isArray(orderBy) ? orderBy : [orderBy];
    const bits = list
      .map((o) => {
        const [k, dir] = Object.entries(o as Record<string, string>)[0] || [];
        if (!k) return "";
        return `${k} ${String(dir).toUpperCase() === "DESC" ? "DESC" : "ASC"}`;
      })
      .filter(Boolean);
    return bits.length ? `ORDER BY ${bits.join(", ")}` : "";
  }

  private attach(row: Record<string, unknown> | undefined, include?: unknown): any {
    if (!row) return row;
    const obj = hydrate(row) as Record<string, unknown>;
    if (!include) return obj;
    if (include === true) return obj;
    for (const [name, spec] of Object.entries(include as Record<string, unknown>)) {
      const rel = RELS[this.table]?.[name];
      if (!rel || spec === false || spec == null) continue;
      const nested = typeof spec === "object" ? (spec as Record<string, unknown>) : {};
      const inc = spec === true ? undefined : nested.include;
      const where = spec === true ? undefined : (nested.where as Where);
      const orderBy = spec === true ? undefined : nested.orderBy;
      const take = spec === true ? undefined : (nested.take as number | undefined);
      if (rel.kind === "belongsTo") {
        const id = obj[rel.fk];
        obj[name] = id ? this.self.table(rel.table).findFirst({ where: { id }, include: inc }) : null;
      } else if (rel.kind === "hasOne") {
        obj[name] = this.self.table(rel.table).findFirst({
          where: { [rel.fk]: obj.id, ...(where || {}) },
          include: inc,
          orderBy,
        });
      } else {
        obj[name] = this.self.table(rel.table).findMany({
          where: { [rel.fk]: obj.id, ...(where || {}) },
          include: inc,
          orderBy,
          take,
        });
      }
    }
    return obj;
  }

  findMany(args: { where?: Where; include?: unknown; orderBy?: unknown; take?: number } = {}) {
    const { sql, params } = this.buildWhere(args.where);
    const q = `SELECT * FROM ${this.table} ${sql} ${this.orderSql(args.orderBy)} ${args.take ? `LIMIT ${Number(args.take)}` : ""}`;
    const rows = this.raw.prepare(q).all(...params) as Record<string, unknown>[];
    return rows.map((r) => this.attach(r, args.include));
  }

  findFirst(args: { where?: Where; include?: unknown; orderBy?: unknown } = {}) {
    return this.findMany({ ...args, take: 1 })[0] || null;
  }

  findUnique(args: { where: Record<string, unknown>; include?: unknown }) {
    const where = { ...args.where };
    for (const [k, v] of Object.entries(where)) {
      if (v && typeof v === "object" && !Array.isArray(v) && COMPOUND[this.table]) {
        Object.assign(where, v);
        delete where[k];
      }
    }
    return this.findFirst({ where, include: args.include });
  }

  count(args: { where?: Where } = {}) {
    const { sql, params } = this.buildWhere(args.where);
    const row = this.raw.prepare(`SELECT COUNT(*) as c FROM ${this.table} ${sql}`).get(...params) as { c: number };
    return row.c;
  }

  create(args: { data: Record<string, unknown>; include?: unknown }) {
    const cols = this.columns();
    const data = { ...args.data };
    const nested: { rel: string; payload: Record<string, unknown> }[] = [];
    for (const [k, v] of Object.entries(data)) {
      if (v && typeof v === "object" && !Array.isArray(v) && !(v instanceof Date) && (v as { create?: unknown }).create) {
        nested.push({ rel: k, payload: (v as { create: Record<string, unknown> }).create });
        delete data[k];
      }
    }
    if (!data.id && cols.has("id")) data.id = makeId();
    if (cols.has("createdAt") && !data.createdAt) data.createdAt = new Date().toISOString();
    if (cols.has("updatedAt") && !data.updatedAt) data.updatedAt = new Date().toISOString();
    const keys = Object.keys(data).filter((k) => cols.has(k) && data[k] !== undefined);
    const placeholders = keys.map(() => "?").join(",");
    this.raw
      .prepare(`INSERT INTO ${this.table} (${keys.join(",")}) VALUES (${placeholders})`)
      .run(...keys.map((k) => persist(data[k], k)));
    const created = this.findUnique({ where: { id: data.id }, include: args.include });
    for (const n of nested) {
      const rel = RELS[this.table]?.[n.rel];
      if (!rel) continue;
      const payload = { ...n.payload };
      if (rel.kind === "hasOne" || rel.kind === "hasMany") payload[rel.fk] = data.id;
      this.self.table(rel.table).create({ data: payload });
    }
    return args.include || nested.length ? this.findUnique({ where: { id: data.id }, include: args.include }) : created;
  }

  createMany(args: { data: Record<string, unknown>[] }) {
    const items = args.data.map((d) => this.create({ data: d }));
    return { count: items.length };
  }

  update(args: { where: Record<string, unknown>; data: Record<string, unknown>; include?: unknown }) {
    const current = this.findUnique({ where: args.where });
    if (!current) throw new Error(`${this.table} not found`);
    const cols = this.columns();
    const data = { ...args.data };
    if (cols.has("updatedAt")) data.updatedAt = new Date().toISOString();
    const keys = Object.keys(data).filter((k) => cols.has(k) && data[k] !== undefined);
    if (keys.length) {
      this.raw
        .prepare(`UPDATE ${this.table} SET ${keys.map((k) => `${k}=?`).join(",")} WHERE id=?`)
        .run(...keys.map((k) => persist(data[k], k)), current.id);
    }
    return this.findUnique({ where: { id: current.id }, include: args.include });
  }

  updateMany(args: { where?: Where; data: Record<string, unknown> }) {
    const rows = this.findMany({ where: args.where });
    for (const r of rows) this.update({ where: { id: r.id }, data: args.data });
    return { count: rows.length };
  }

  upsert(args: {
    where: Record<string, unknown>;
    update: Record<string, unknown>;
    create: Record<string, unknown>;
  }) {
    const existing = this.findUnique({ where: args.where });
    if (existing) return this.update({ where: { id: existing.id }, data: args.update });
    return this.create({ data: args.create });
  }

  deleteMany(args: { where?: Where } = {}) {
    const { sql, params } = this.buildWhere(args.where);
    const res = this.raw.prepare(`DELETE FROM ${this.table} ${sql}`).run(...params);
    return { count: res.changes };
  }

  groupBy(args: { by: string[]; _count?: boolean | true }) {
    const by = args.by.join(", ");
    const rows = this.raw.prepare(`SELECT ${by}, COUNT(*) as _count FROM ${this.table} GROUP BY ${by}`).all() as Record<
      string,
      unknown
    >[];
    return rows.map((r) => ({ ...r, _count: r._count }));
  }
}

export class Orm {
  raw: DatabaseSync;
  user: Table;
  passwordReset: Table;
  student: Table;
  teacher: Table;
  staff: Table;
  course: Table;
  courseTeacher: Table;
  enrollment: Table;
  admission: Table;
  feeAccount: Table;
  installment: Table;
  payment: Table;
  classSession: Table;
  attendance: Table;
  material: Table;
  assignment: Table;
  assignmentSubmission: Table;
  exam: Table;
  examAttempt: Table;
  certificate: Table;
  notice: Table;
  notification: Table;
  message: Table;
  enquiry: Table;
  event: Table;
  galleryItem: Table;
  testimonial: Table;
  fAQ: Table;
  auditLog: Table;
  setting: Table;
  referral: Table;

  constructor(file: string) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    this.raw = new DatabaseSync(file);
    this.raw.exec("PRAGMA journal_mode = WAL;");
    this.raw.exec("PRAGMA foreign_keys = ON;");
    migrate(this.raw);
    this.user = new Table(this.raw, "User", this);
    this.passwordReset = new Table(this.raw, "PasswordReset", this);
    this.student = new Table(this.raw, "Student", this);
    this.teacher = new Table(this.raw, "Teacher", this);
    this.staff = new Table(this.raw, "Staff", this);
    this.course = new Table(this.raw, "Course", this);
    this.courseTeacher = new Table(this.raw, "CourseTeacher", this);
    this.enrollment = new Table(this.raw, "Enrollment", this);
    this.admission = new Table(this.raw, "Admission", this);
    this.feeAccount = new Table(this.raw, "FeeAccount", this);
    this.installment = new Table(this.raw, "Installment", this);
    this.payment = new Table(this.raw, "Payment", this);
    this.classSession = new Table(this.raw, "ClassSession", this);
    this.attendance = new Table(this.raw, "Attendance", this);
    this.material = new Table(this.raw, "Material", this);
    this.assignment = new Table(this.raw, "Assignment", this);
    this.assignmentSubmission = new Table(this.raw, "AssignmentSubmission", this);
    this.exam = new Table(this.raw, "Exam", this);
    this.examAttempt = new Table(this.raw, "ExamAttempt", this);
    this.certificate = new Table(this.raw, "Certificate", this);
    this.notice = new Table(this.raw, "Notice", this);
    this.notification = new Table(this.raw, "Notification", this);
    this.message = new Table(this.raw, "Message", this);
    this.enquiry = new Table(this.raw, "Enquiry", this);
    this.event = new Table(this.raw, "Event", this);
    this.galleryItem = new Table(this.raw, "GalleryItem", this);
    this.testimonial = new Table(this.raw, "Testimonial", this);
    this.fAQ = new Table(this.raw, "FAQ", this);
    this.auditLog = new Table(this.raw, "AuditLog", this);
    this.setting = new Table(this.raw, "Setting", this);
    this.referral = new Table(this.raw, "Referral", this);
  }

  table(name: string) {
    const map: Record<string, Table> = {
      User: this.user,
      PasswordReset: this.passwordReset,
      Student: this.student,
      Teacher: this.teacher,
      Staff: this.staff,
      Course: this.course,
      CourseTeacher: this.courseTeacher,
      Enrollment: this.enrollment,
      Admission: this.admission,
      FeeAccount: this.feeAccount,
      Installment: this.installment,
      Payment: this.payment,
      ClassSession: this.classSession,
      Attendance: this.attendance,
      Material: this.material,
      Assignment: this.assignment,
      AssignmentSubmission: this.assignmentSubmission,
      Exam: this.exam,
      ExamAttempt: this.examAttempt,
      Certificate: this.certificate,
      Notice: this.notice,
      Notification: this.notification,
      Message: this.message,
      Enquiry: this.enquiry,
      Event: this.event,
      GalleryItem: this.galleryItem,
      Testimonial: this.testimonial,
      FAQ: this.fAQ,
      AuditLog: this.auditLog,
      Setting: this.setting,
      Referral: this.referral,
    };
    return map[name];
  }

  async $disconnect() {
    this.raw.close();
  }
}

function migrate(db: DatabaseSync) {
  db.exec(`
  CREATE TABLE IF NOT EXISTS User (
    id TEXT PRIMARY KEY, email TEXT UNIQUE, phone TEXT, passwordHash TEXT,
    role TEXT DEFAULT 'STUDENT', name TEXT, photo TEXT, locale TEXT DEFAULT 'en',
    theme TEXT DEFAULT 'light', isActive INTEGER DEFAULT 1, lastLoginAt TEXT,
    createdAt TEXT, updatedAt TEXT
  );
  CREATE TABLE IF NOT EXISTS PasswordReset (
    id TEXT PRIMARY KEY, userId TEXT, token TEXT UNIQUE, expiresAt TEXT, used INTEGER DEFAULT 0, createdAt TEXT
  );
  CREATE TABLE IF NOT EXISTS Course (
    id TEXT PRIMARY KEY, name TEXT, slug TEXT UNIQUE, category TEXT, shortDescription TEXT,
    description TEXT, duration TEXT, durationMonths INTEGER DEFAULT 6, eligibility TEXT,
    type TEXT DEFAULT 'HYBRID', fees INTEGER, registrationFee INTEGER DEFAULT 500,
    certification TEXT, careerOpportunities TEXT, syllabus TEXT, internship TEXT,
    featured INTEGER DEFAULT 0, seats INTEGER DEFAULT 40, enrolled INTEGER DEFAULT 0,
    image TEXT, highlights TEXT, isActive INTEGER DEFAULT 1, createdAt TEXT, updatedAt TEXT
  );
  CREATE TABLE IF NOT EXISTS Student (
    id TEXT PRIMARY KEY, userId TEXT UNIQUE, studentId TEXT UNIQUE, dob TEXT, gender TEXT,
    bloodGroup TEXT, address TEXT, city TEXT, state TEXT, pincode TEXT, parentName TEXT,
    parentPhone TEXT, parentEmail TEXT, emergencyPhone TEXT, nationality TEXT DEFAULT 'Indian',
    aadhaarLast4 TEXT, courseId TEXT, batch TEXT, admissionDate TEXT, status TEXT DEFAULT 'ACTIVE',
    referralCode TEXT UNIQUE, referredBy TEXT
  );
  CREATE TABLE IF NOT EXISTS Teacher (
    id TEXT PRIMARY KEY, userId TEXT UNIQUE, employeeId TEXT UNIQUE, department TEXT,
    specialization TEXT, qualification TEXT, experienceYears INTEGER DEFAULT 0,
    joiningDate TEXT, bio TEXT
  );
  CREATE TABLE IF NOT EXISTS Staff (
    id TEXT PRIMARY KEY, userId TEXT UNIQUE, employeeId TEXT UNIQUE, department TEXT, designation TEXT
  );
  CREATE TABLE IF NOT EXISTS CourseTeacher (
    id TEXT PRIMARY KEY, courseId TEXT, teacherId TEXT, UNIQUE(courseId, teacherId)
  );
  CREATE TABLE IF NOT EXISTS Enrollment (
    id TEXT PRIMARY KEY, studentId TEXT, courseId TEXT, progress INTEGER DEFAULT 0,
    status TEXT DEFAULT 'ACTIVE', startedAt TEXT, UNIQUE(studentId, courseId)
  );
  CREATE TABLE IF NOT EXISTS Admission (
    id TEXT PRIMARY KEY, applicationNo TEXT UNIQUE, courseId TEXT, userId TEXT, fullName TEXT,
    email TEXT, phone TEXT, dob TEXT, gender TEXT, address TEXT, city TEXT, state TEXT,
    pincode TEXT, parentName TEXT, parentPhone TEXT, qualification TEXT, lastInstitution TEXT,
    yearOfPassing TEXT, percentage TEXT, photoUrl TEXT, signatureUrl TEXT, documents TEXT,
    status TEXT DEFAULT 'PENDING', remarks TEXT, reviewedBy TEXT, reviewedAt TEXT,
    createdAt TEXT, updatedAt TEXT
  );
  CREATE TABLE IF NOT EXISTS FeeAccount (
    id TEXT PRIMARY KEY, studentId TEXT UNIQUE, courseId TEXT, totalAmount INTEGER,
    paidAmount INTEGER DEFAULT 0, dueAmount INTEGER, status TEXT DEFAULT 'DUE'
  );
  CREATE TABLE IF NOT EXISTS Installment (
    id TEXT PRIMARY KEY, feeAccountId TEXT, label TEXT, amount INTEGER, dueDate TEXT,
    status TEXT DEFAULT 'PENDING', paidAt TEXT
  );
  CREATE TABLE IF NOT EXISTS Payment (
    id TEXT PRIMARY KEY, feeAccountId TEXT, amount INTEGER, method TEXT DEFAULT 'UPI',
    txnId TEXT UNIQUE, receiptNo TEXT UNIQUE, status TEXT DEFAULT 'SUCCESS',
    gateway TEXT DEFAULT 'MOCK', note TEXT, createdAt TEXT
  );
  CREATE TABLE IF NOT EXISTS ClassSession (
    id TEXT PRIMARY KEY, courseId TEXT, teacherId TEXT, title TEXT, topic TEXT, date TEXT,
    startTime TEXT, endTime TEXT, mode TEXT DEFAULT 'OFFLINE', room TEXT, meetingLink TEXT,
    status TEXT DEFAULT 'SCHEDULED'
  );
  CREATE TABLE IF NOT EXISTS Attendance (
    id TEXT PRIMARY KEY, studentId TEXT, sessionId TEXT, status TEXT DEFAULT 'PRESENT',
    markedById TEXT, markedAt TEXT, UNIQUE(studentId, sessionId)
  );
  CREATE TABLE IF NOT EXISTS Material (
    id TEXT PRIMARY KEY, courseId TEXT, teacherId TEXT, title TEXT, description TEXT,
    type TEXT, url TEXT, module TEXT, duration TEXT, isPublished INTEGER DEFAULT 1, createdAt TEXT
  );
  CREATE TABLE IF NOT EXISTS Assignment (
    id TEXT PRIMARY KEY, courseId TEXT, teacherId TEXT, title TEXT, description TEXT,
    dueDate TEXT, maxMarks INTEGER DEFAULT 100, attachment TEXT, isPublished INTEGER DEFAULT 1, createdAt TEXT
  );
  CREATE TABLE IF NOT EXISTS AssignmentSubmission (
    id TEXT PRIMARY KEY, assignmentId TEXT, studentId TEXT, content TEXT, fileUrl TEXT,
    marks INTEGER, feedback TEXT, status TEXT DEFAULT 'SUBMITTED', submittedAt TEXT,
    UNIQUE(assignmentId, studentId)
  );
  CREATE TABLE IF NOT EXISTS Exam (
    id TEXT PRIMARY KEY, courseId TEXT, teacherId TEXT, title TEXT, type TEXT DEFAULT 'MCQ',
    durationMin INTEGER DEFAULT 30, totalMarks INTEGER DEFAULT 100, passingMarks INTEGER DEFAULT 40,
    startAt TEXT, endAt TEXT, questions TEXT, isPublished INTEGER DEFAULT 1, createdAt TEXT
  );
  CREATE TABLE IF NOT EXISTS ExamAttempt (
    id TEXT PRIMARY KEY, examId TEXT, studentId TEXT, answers TEXT, score INTEGER DEFAULT 0,
    percentage REAL DEFAULT 0, grade TEXT, startedAt TEXT, submittedAt TEXT,
    status TEXT DEFAULT 'IN_PROGRESS', UNIQUE(examId, studentId)
  );
  CREATE TABLE IF NOT EXISTS Certificate (
    id TEXT PRIMARY KEY, studentId TEXT, courseId TEXT, certNo TEXT UNIQUE, issueDate TEXT,
    duration TEXT, grade TEXT, verifyToken TEXT UNIQUE
  );
  CREATE TABLE IF NOT EXISTS Notice (
    id TEXT PRIMARY KEY, title TEXT, content TEXT, audience TEXT DEFAULT 'ALL',
    priority TEXT DEFAULT 'NORMAL', category TEXT, isPinned INTEGER DEFAULT 0,
    createdAt TEXT, expiresAt TEXT
  );
  CREATE TABLE IF NOT EXISTS Notification (
    id TEXT PRIMARY KEY, userId TEXT, title TEXT, body TEXT, type TEXT DEFAULT 'INFO',
    link TEXT, isRead INTEGER DEFAULT 0, createdAt TEXT
  );
  CREATE TABLE IF NOT EXISTS Message (
    id TEXT PRIMARY KEY, fromId TEXT, toId TEXT, content TEXT, isRead INTEGER DEFAULT 0, createdAt TEXT
  );
  CREATE TABLE IF NOT EXISTS Enquiry (
    id TEXT PRIMARY KEY, name TEXT, phone TEXT, email TEXT, course TEXT, message TEXT,
    source TEXT DEFAULT 'WEBSITE', status TEXT DEFAULT 'NEW', assignedTo TEXT, createdAt TEXT
  );
  CREATE TABLE IF NOT EXISTS Event (
    id TEXT PRIMARY KEY, title TEXT, description TEXT, date TEXT, endDate TEXT,
    venue TEXT, image TEXT, category TEXT
  );
  CREATE TABLE IF NOT EXISTS GalleryItem (
    id TEXT PRIMARY KEY, title TEXT, image TEXT, category TEXT, createdAt TEXT
  );
  CREATE TABLE IF NOT EXISTS Testimonial (
    id TEXT PRIMARY KEY, name TEXT, role TEXT, course TEXT, quote TEXT, photo TEXT, rating INTEGER DEFAULT 5
  );
  CREATE TABLE IF NOT EXISTS AuditLog (
    id TEXT PRIMARY KEY, userId TEXT, action TEXT, entity TEXT, entityId TEXT, details TEXT, ip TEXT, createdAt TEXT
  );
  CREATE TABLE IF NOT EXISTS Setting (id TEXT PRIMARY KEY, key TEXT UNIQUE, value TEXT);
  CREATE TABLE IF NOT EXISTS FAQ (
    id TEXT PRIMARY KEY, question TEXT, answer TEXT, category TEXT, sortOrder INTEGER DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS Referral (
    id TEXT PRIMARY KEY, code TEXT UNIQUE, ownerStudent TEXT, usedByEmail TEXT, reward TEXT,
    status TEXT DEFAULT 'ACTIVE', createdAt TEXT
  );
  `);
}
