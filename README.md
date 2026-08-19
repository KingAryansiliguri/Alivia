# Northern Skill Institute Siliguri (NSI)

**Learn Skills • Build Careers • Shape Your Future**

A production-shaped institute management and student-learning application for **Northern Skill Institute Siliguri** (Siliguri, Darjeeling, West Bengal). Hybrid **online + offline** programmes. Built for students, parents, teachers, counsellors and administrators.

Education • Skill Development • Career

---

## What you can do

| Role | Capabilities |
| --- | --- |
| **Public / parent** | Browse courses, compare programmes, apply for admission, track application, enquiry, FAQ, events, gallery, placements, certificate verification, prospectus |
| **Student** | Profile, digital ID (QR), timetable, live/offline classes, attendance, notes/PDFs/videos, assignments, timed quizzes, results, fees + receipts, certificates, notices, faculty messaging, referral code |
| **Teacher** | Class list, mark attendance, upload materials, create assignments & quizzes, enter marks, timetable, notices, student messages |
| **Admin / counsellor** | Analytics, students, teachers, course CRUD, approve/reject admissions, fee ledger, exams, issue certificates, notices + inbox blast, reports, staff, website content, settings, audit log |

---

## Stack (free / open-source)

- **Frontend:** Next.js 14 (App Router) + React 18 + TypeScript + Tailwind CSS
- **Backend:** Next.js Route Handlers (Node.js REST API). Modular `/src/app/api/*` — can be extracted to Express later without rewriting domain logic.
- **Database:** SQLite via Node’s built-in `node:sqlite` and a Prisma-shaped repository (`src/lib/orm.ts`). Schema documented in `prisma/schema.prisma` for a later PostgreSQL/Prisma production cutover.
- **Auth:** JWT in an http-only cookie (`jose` + `bcryptjs`), role-based middleware, password reset tokens.
- **Files:** Local `public/uploads` (swap for S3 / Cloudflare R2).
- **Payments:** Signed mock checkout that writes a real ledger + receipt. Integration point: `src/app/api/fees/pay/route.ts` (`gateway: "MOCK"`).
- **Notifications:** In-app inbox (ready for FCM / WhatsApp Business API).
- **QR:** `qrcode` for student ID and certificate verification.

---

## Quick start

```bash
npm install
npx prisma db push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Student | `student@nsisiliguri.edu.in` | `Nsi@Student2026` |
| Teacher | `teacher@nsisiliguri.edu.in` | `Nsi@Teach2026` |
| Admin | `admin@nsisiliguri.edu.in` | `Nsi@Admin2026` |
| Counsellor | `counsellor@nsisiliguri.edu.in` | `Nsi@Counsel2026` |

Certificate demo: `NSI-CERT-2025-10421`

---

## Architecture

```
src/
  app/                 # App Router pages + REST API
    api/               # Auth, courses, admissions, fees, exams, …
    student/           # Student portal (bottom nav on mobile)
    teacher/           # Faculty desk
    admin/             # Management console
  components/          # Design system + shells
  context/             # Auth, theme (dark mode), i18n (EN / HI / BN)
  lib/                 # Prisma, JWT, money/date helpers, institute brand
prisma/
  schema.prisma        # Full academic data model
  seed.ts              # Realistic Siliguri seed (courses, people, ledger)
```

### Core domain tables

`User` → `Student` | `Teacher` | `Staff`  
`Course` + `CourseTeacher` + `Enrollment`  
`Admission` (application number + status machine)  
`FeeAccount` → `Installment` + `Payment`  
`ClassSession` + `Attendance`  
`Material` `Assignment` `Exam` `ExamAttempt`  
`Certificate` (public verify by number / QR)  
`Notice` `Notification` `Message` `Enquiry`  
`Event` `GalleryItem` `FAQ` `Testimonial`  
`AuditLog` `Setting` `Referral` `PasswordReset`

### Security

- HTTP-only JWT, 7-day expiry
- Role guards in middleware + every mutating API
- Zod validation on public writes
- Upload allow-list (JPG/PNG/WEBP/PDF, 6 MB)
- Passwords hashed with bcrypt
- Admin actions written to `AuditLog`
- Student PII is not exposed on public certificate verify beyond name + course

### Payment gateway later

Replace the mock confirm in `/api/fees/pay` with Razorpay / Cashfree order creation. Keep `Payment.txnId`, `receiptNo`, `gateway` and the installment state machine — the UI already treats them as the source of truth.

### Notifications later

`Notification` rows are the canonical inbox. A worker can fan-out the same payload to FCM and WhatsApp using `User.phone`.

---

## Brand placeholders

Update in `src/lib/utils.ts` → `INSTITUTE` and Admin → Settings.

Official details taken from the institute Facebook page:

- Campus: 2/1, Gopa Sarkar Street, Baghajatin Colony, Siliguri, Darjeeling, West Bengal 734003
- Phone / WhatsApp: +91 85091 95848
- Email: thevoiceofsiliguri@gmail.com
- Website: [sites.google.com/view/www-northernskillinstitute-com/home](https://sites.google.com/view/www-northernskillinstitute-com/home)
- Facebook: [Northern skill institute siliguri](https://www.facebook.com/profile.php?id=61593004019053)
- Unit of: The Voice of Siliguri & Darjeeling News

Logo / seal / campus photography live in `public/brand/`.

---

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server on `0.0.0.0:3000` |
| `npm run build` | Production build |
| `npm run db:push` | Sync Prisma schema |
| `npm run db:seed` | Reseed demo data |
| `npm run db:reset` | Wipe + reseed |

The schema is modular: add a branch, a new course category or a second campus by extending Prisma models — you do not need to rebuild the app shell.
