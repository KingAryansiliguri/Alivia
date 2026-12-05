import bcrypt from "bcryptjs";
import { db } from "../src/lib/db";

function daysFromNow(n: number) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  d.setHours(10, 0, 0, 0);
  return d;
}

function daysAgo(n: number) {
  return daysFromNow(-n);
}

async function main() {
  await db.referral.deleteMany();
  await db.auditLog.deleteMany();
  await db.notification.deleteMany();
  await db.message.deleteMany();
  await db.enquiry.deleteMany();
  await db.examAttempt.deleteMany();
  await db.assignmentSubmission.deleteMany();
  await db.attendance.deleteMany();
  await db.payment.deleteMany();
  await db.installment.deleteMany();
  await db.feeAccount.deleteMany();
  await db.certificate.deleteMany();
  await db.enrollment.deleteMany();
  await db.material.deleteMany();
  await db.assignment.deleteMany();
  await db.exam.deleteMany();
  await db.classSession.deleteMany();
  await db.admission.deleteMany();
  await db.courseTeacher.deleteMany();
  await db.student.deleteMany();
  await db.teacher.deleteMany();
  await db.staff.deleteMany();
  await db.passwordReset.deleteMany();
  await db.user.deleteMany();
  await db.course.deleteMany();
  await db.notice.deleteMany();
  await db.event.deleteMany();
  await db.galleryItem.deleteMany();
  await db.testimonial.deleteMany();
  await db.fAQ.deleteMany();
  await db.setting.deleteMany();

  const hash = {
    admin: await bcrypt.hash("Nsi@Admin2026", 10),
    teacher: await bcrypt.hash("Nsi@Teach2026", 10),
    student: await bcrypt.hash("Nsi@Student2026", 10),
    counsel: await bcrypt.hash("Nsi@Counsel2026", 10),
  };

  const coursesData = [
    {
      name: "Diploma in Hospital Management",
      slug: "diploma-hospital-management",
      category: "Hospital Management",
      shortDescription: "Run hospital operations, front office, billing and quality systems with industry-ready skills.",
      description:
        "A flagship NSI programme for students who want to build a career in hospital and healthcare administration. The course blends classroom theory, hospital visits in Siliguri, and live case work on OPD flow, medical records, insurance desks and NABH-oriented quality practices.",
      duration: "12 months",
      durationMonths: 12,
      eligibility: "10+2 in any stream, minimum 45%",
      type: "HYBRID",
      fees: 45000,
      registrationFee: 1000,
      certification: "NSI Diploma + Internship Certificate",
      careerOpportunities: JSON.stringify([
        "Hospital Administrator",
        "Front Office Executive",
        "Medical Records Officer",
        "Insurance Desk Coordinator",
        "Quality Assistant",
      ]),
      syllabus: JSON.stringify([
        { module: "Healthcare Systems in India", topics: ["Public vs private hospitals", "Referral pathways", "NABH overview"] },
        { module: "Hospital Operations", topics: ["OPD/IPD flow", "Admission & discharge", "CSSD basics"] },
        { module: "Health Information & Billing", topics: ["EMR", "TPA/insurance", "Cashless claims"] },
        { module: "HR & Soft Skills", topics: ["Patient communication", "Conflict handling", "Leadership"] },
        { module: "Internship", topics: ["8-week hospital posting", "Project report"] },
      ]),
      internship: "8-week supervised posting in partner hospitals across Siliguri and North Bengal.",
      featured: true,
      seats: 40,
      enrolled: 28,
      image: "/courses/hospital-mgmt.jpg",
      highlights: JSON.stringify(["Hospital visits every month", "Placement assistance", "NABH-oriented curriculum", "Bilingual classroom support"]),
    },
    {
      name: "Bachelor of Hospital Administration (BHA)",
      slug: "bha-hospital-administration",
      category: "Hospital Management",
      shortDescription: "A 3-year professional degree pathway for future healthcare leaders.",
      description:
        "The BHA programme develops managers who can lead departments, understand healthcare finance, and implement quality systems. Ideal for students targeting mid-level hospital leadership or further MBA/MHA study.",
      duration: "36 months",
      durationMonths: 36,
      eligibility: "10+2 with 50% (any stream)",
      type: "HYBRID",
      fees: 120000,
      registrationFee: 2000,
      certification: "BHA Degree Pathway Certificate + NSI Academic Transcript",
      careerOpportunities: JSON.stringify(["Asst. Hospital Administrator", "Operations Executive", "Quality Coordinator", "Healthcare Analyst"]),
      syllabus: JSON.stringify([
        { module: "Year 1 — Foundations", topics: ["Anatomy for managers", "Health economics", "Communication"] },
        { module: "Year 2 — Operations", topics: ["Clinical services", "Supply chain", "Hospital finance"] },
        { module: "Year 3 — Leadership", topics: ["Strategy", "Internship", "Capstone project"] },
      ]),
      internship: "Two internships totalling 16 weeks in multi-speciality hospitals.",
      featured: true,
      seats: 30,
      enrolled: 18,
      image: "/courses/hospital-mgmt.jpg",
      highlights: JSON.stringify(["Degree-oriented pathway", "Industry mentors", "Research project"]),
    },
    {
      name: "Diploma in Medical Laboratory Technology (DMLT)",
      slug: "dmlt",
      category: "Paramedical Courses",
      shortDescription: "Become a skilled lab technician for hospitals, diagnostic centres and blood banks.",
      description:
        "Hands-on DMLT training covering phlebotomy, haematology, biochemistry, microbiology and lab safety. Students practise on teaching labs and rotate through diagnostic partners.",
      duration: "24 months",
      durationMonths: 24,
      eligibility: "10+2 Science (PCB preferred), 45%",
      type: "HYBRID",
      fees: 55000,
      registrationFee: 1000,
      certification: "NSI DMLT Diploma + Skill Logbook",
      careerOpportunities: JSON.stringify(["Lab Technician", "Phlebotomist", "Blood Bank Assistant", "Pathology Lab Executive"]),
      syllabus: JSON.stringify([
        { module: "Lab Fundamentals", topics: ["Safety", "Glassware", "Quality control"] },
        { module: "Haematology & Blood Bank", topics: ["CBC", "Grouping", "Cross matching"] },
        { module: "Clinical Biochemistry", topics: ["Sugar", "LFT", "KFT", "Lipid profile"] },
        { module: "Microbiology", topics: ["Staining", "Culture basics", "Infection control"] },
      ]),
      internship: "6-month diagnostic lab rotation.",
      featured: true,
      seats: 36,
      enrolled: 30,
      image: "/courses/paramedical.jpg",
      highlights: JSON.stringify(["Daily practicals", "Logbook assessed", "Placement in diagnostic chains"]),
    },
    {
      name: "Diploma in Radiology & Imaging Technology",
      slug: "diploma-radiology-imaging",
      category: "Paramedical Courses",
      shortDescription: "Train on X-ray, CT basics and patient positioning with radiation safety.",
      description:
        "A professional imaging programme focusing on radiographic technique, radiation protection, dark-room/CR-DR workflow and patient care in radiology departments.",
      duration: "24 months",
      durationMonths: 24,
      eligibility: "10+2 Science, 45%",
      type: "HYBRID",
      fees: 60000,
      registrationFee: 1500,
      certification: "NSI Diploma in Radiology & Imaging",
      careerOpportunities: JSON.stringify(["X-Ray Technician", "Imaging Assistant", "CT Helper", "PACS Assistant"]),
      syllabus: JSON.stringify([
        { module: "Radiation Physics", topics: ["X-ray production", "Safety limits"] },
        { module: "Positioning", topics: ["Chest", "Spine", "Extremities"] },
        { module: "Modalities", topics: ["CR/DR", "CT overview", "USG assistance"] },
      ]),
      internship: "Hospital radiology department posting.",
      featured: false,
      seats: 24,
      enrolled: 16,
      image: "/courses/paramedical.jpg",
      highlights: JSON.stringify(["Radiation safety first", "Hospital-tied practicals"]),
    },
    {
      name: "Certificate in Patient Care Assistant",
      slug: "patient-care-assistant",
      category: "Healthcare Skills",
      shortDescription: "A fast-track bedside care programme for hospitals, home care and nursing homes.",
      description:
        "Learn vital signs, patient hygiene, mobility assistance, infection control and basic emergency response. Designed for quick employability in North Bengal’s growing healthcare sector.",
      duration: "6 months",
      durationMonths: 6,
      eligibility: "Class 10 pass",
      type: "HYBRID",
      fees: 18000,
      registrationFee: 500,
      certification: "NSI Patient Care Certificate",
      careerOpportunities: JSON.stringify(["Patient Care Assistant", "Home Care Attendant", "Ward Assistant"]),
      syllabus: JSON.stringify([
        { module: "Basics of Care", topics: ["Hygiene", "Nutrition", "Documentation"] },
        { module: "Clinical Skills", topics: ["Vitals", "First aid", "Mobility"] },
      ]),
      internship: "4-week hospital / home-care posting.",
      featured: true,
      seats: 50,
      enrolled: 41,
      image: "/courses/healthcare.jpg",
      highlights: JSON.stringify(["Job-oriented", "Weekend batches available", "Women-friendly hostel guidance"]),
    },
    {
      name: "Certificate in Emergency Medical Technician",
      slug: "emt-certificate",
      category: "Healthcare Skills",
      shortDescription: "Ambulance and emergency-response skills for first responders.",
      description:
        "Covers BLS concepts, trauma first response, ambulance equipment, triage and handover to ER teams. Suitable for hospital ER assistants and private ambulance services.",
      duration: "6 months",
      durationMonths: 6,
      eligibility: "10+2 any stream",
      type: "HYBRID",
      fees: 25000,
      registrationFee: 800,
      certification: "NSI EMT Certificate",
      careerOpportunities: JSON.stringify(["EMT", "Ambulance Assistant", "ER Aide"]),
      syllabus: JSON.stringify([
        { module: "Emergency Response", topics: ["Scene safety", "ABC", "Triage"] },
        { module: "Skills Lab", topics: ["CPR practice", "Splinting", "Oxygen"] },
      ]),
      internship: "Ambulance / ER observation posting.",
      featured: false,
      seats: 30,
      enrolled: 14,
      image: "/courses/healthcare.jpg",
      highlights: JSON.stringify(["Simulation lab", "CPR practice"]),
    },
    {
      name: "Diploma in Nursing Assistant",
      slug: "diploma-nursing-assistant",
      category: "Paramedical Courses",
      shortDescription: "Structured nursing-assistant training with hospital exposure.",
      description:
        "Prepares students for assisting registered nurses in wards, OT holding and OPD. Strong emphasis on ethics, infection control and compassionate communication.",
      duration: "12 months",
      durationMonths: 12,
      eligibility: "10+2 any stream, 40%",
      type: "HYBRID",
      fees: 28000,
      registrationFee: 700,
      certification: "NSI Diploma in Nursing Assistance",
      careerOpportunities: JSON.stringify(["Nursing Assistant", "Ward Coordinator", "Clinic Assistant"]),
      syllabus: JSON.stringify([
        { module: "Fundamentals of Nursing", topics: ["Bed making", "Vitals", "Medication assist"] },
        { module: "Special Wards", topics: ["Paediatric assist", "Geriatric care"] },
      ]),
      internship: "Hospital ward rotation.",
      featured: false,
      seats: 40,
      enrolled: 22,
      image: "/courses/healthcare.jpg",
      highlights: JSON.stringify(["Female hostel guidance", "Night-shift readiness module"]),
    },
    {
      name: "Diploma in Computer Applications (DCA)",
      slug: "dca",
      category: "Computer Courses",
      shortDescription: "Office automation, internet, basics of design and computer fundamentals.",
      description:
        "A complete beginner-to-job computer diploma covering Windows, MS Office, internet, email, intro to Tally and basic graphic tools — taught in English, Hindi and Bengali.",
      duration: "12 months",
      durationMonths: 12,
      eligibility: "Class 10 pass",
      type: "HYBRID",
      fees: 22000,
      registrationFee: 500,
      certification: "NSI DCA",
      careerOpportunities: JSON.stringify(["Computer Operator", "Office Executive", "Data Entry", "Front Desk"]),
      syllabus: JSON.stringify([
        { module: "IT Fundamentals", topics: ["Hardware", "OS", "Internet safety"] },
        { module: "MS Office", topics: ["Word", "Excel", "PowerPoint"] },
        { module: "Workplace IT", topics: ["Email", "Google Workspace", "Tally intro"] },
      ]),
      internship: "Optional 4-week office internship.",
      featured: true,
      seats: 60,
      enrolled: 48,
      image: "/courses/computer.jpg",
      highlights: JSON.stringify(["Bilingual faculty", "Lab every day", "Govt. form-filling practice"]),
    },
    {
      name: "Advanced Diploma in IT & Digital Skills",
      slug: "advanced-it-digital-skills",
      category: "IT & Digital Skills",
      shortDescription: "Web, digital tools, cloud basics and workplace automation.",
      description:
        "For students who already know computers and want job-ready digital skills: HTML/CSS, no-code tools, Canva, analytics basics and professional communication.",
      duration: "12 months",
      durationMonths: 12,
      eligibility: "10+2 or DCA / equivalent",
      type: "HYBRID",
      fees: 35000,
      registrationFee: 800,
      certification: "NSI Advanced Diploma — IT & Digital Skills",
      careerOpportunities: JSON.stringify(["Junior Web Associate", "Digital Executive", "IT Support"]),
      syllabus: JSON.stringify([
        { module: "Web Foundations", topics: ["HTML", "CSS", "Git basics"] },
        { module: "Digital Workplace", topics: ["Canva", "Sheets", "Automation"] },
      ]),
      internship: "Live client mini-project.",
      featured: true,
      seats: 35,
      enrolled: 21,
      image: "/courses/computer.jpg",
      highlights: JSON.stringify(["Portfolio project", "Interview prep"]),
    },
    {
      name: "Certificate in Digital Marketing",
      slug: "digital-marketing",
      category: "IT & Digital Skills",
      shortDescription: "SEO, social media, ads literacy and local business marketing.",
      description:
        "Learn how Siliguri businesses grow online. Students run a practice campaign for a local brand and present results to faculty.",
      duration: "6 months",
      durationMonths: 6,
      eligibility: "10+2 any stream",
      type: "ONLINE",
      fees: 20000,
      registrationFee: 500,
      certification: "NSI Digital Marketing Certificate",
      careerOpportunities: JSON.stringify(["Social Media Executive", "SEO Trainee", "Content Coordinator"]),
      syllabus: JSON.stringify([
        { module: "Foundations", topics: ["Funnel", "Personas", "Content"] },
        { module: "Channels", topics: ["SEO", "Meta ads literacy", "WhatsApp business"] },
      ]),
      internship: "Campaign for a local SME.",
      featured: false,
      seats: 40,
      enrolled: 19,
      image: "/courses/computer.jpg",
      highlights: JSON.stringify(["Live campaign", "Weekend online batch"]),
    },
    {
      name: "Certificate in Web Development",
      slug: "web-development",
      category: "IT & Digital Skills",
      shortDescription: "Front-end web development with a capstone website project.",
      description:
        "HTML, CSS, JavaScript and a simple React introduction. Students publish a personal portfolio by the end of the course.",
      duration: "6 months",
      durationMonths: 6,
      eligibility: "10+2 with basic computer knowledge",
      type: "HYBRID",
      fees: 24000,
      registrationFee: 600,
      certification: "NSI Web Development Certificate",
      careerOpportunities: JSON.stringify(["Junior Frontend Intern", "Website Maintainer"]),
      syllabus: JSON.stringify([
        { module: "Markup & Style", topics: ["HTML5", "CSS Flex/Grid"] },
        { module: "Interactivity", topics: ["JS", "DOM", "Intro to React"] },
      ]),
      internship: "Capstone site for an NSI partner.",
      featured: false,
      seats: 30,
      enrolled: 17,
      image: "/courses/computer.jpg",
      highlights: JSON.stringify(["GitHub portfolio", "Mentor reviews"]),
    },
    {
      name: "Certificate in Tally & GST",
      slug: "tally-gst",
      category: "Computer Courses",
      shortDescription: "Accounts, GST returns literacy and TallyPrime practice.",
      description:
        "A compact professional course for shop owners, commerce students and office staff who need Tally and GST working knowledge.",
      duration: "4 months",
      durationMonths: 4,
      eligibility: "Class 10 pass",
      type: "OFFLINE",
      fees: 12000,
      registrationFee: 400,
      certification: "NSI Tally & GST Certificate",
      careerOpportunities: JSON.stringify(["Accounts Assistant", "GST Data Operator", "Billing Executive"]),
      syllabus: JSON.stringify([
        { module: "TallyPrime", topics: ["Ledgers", "Vouchers", "Inventory"] },
        { module: "GST", topics: ["Invoicing", "GSTR overview", "Reconciliation"] },
      ]),
      internship: "Practice set on real-format books.",
      featured: false,
      seats: 45,
      enrolled: 33,
      image: "/courses/computer.jpg",
      highlights: JSON.stringify(["Practice company files", "Evening batch"]),
    },
    {
      name: "Diploma in Beauty & Wellness",
      slug: "beauty-wellness",
      category: "Vocational Courses",
      shortDescription: "Salon, skin and wellness skills with entrepreneurship modules.",
      description:
        "Vocational diploma covering beauty therapy, salon hygiene, customer handling and a starter kit for self-employment in Siliguri and nearby towns.",
      duration: "12 months",
      durationMonths: 12,
      eligibility: "Class 10 pass",
      type: "OFFLINE",
      fees: 20000,
      registrationFee: 500,
      certification: "NSI Vocational Diploma — Beauty & Wellness",
      careerOpportunities: JSON.stringify(["Beauty Therapist", "Salon Assistant", "Self-employed Artist"]),
      syllabus: JSON.stringify([
        { module: "Skin & Makeup", topics: ["Facials", "Bridal basics"] },
        { module: "Business", topics: ["Salon setup", "Pricing", "Hygiene"] },
      ]),
      internship: "Salon internship in partner parlours.",
      featured: false,
      seats: 28,
      enrolled: 15,
      image: "/courses/healthcare.jpg",
      highlights: JSON.stringify(["Starter kit guidance", "Women entrepreneurship cell"]),
    },
    {
      name: "Professional Spoken English & Soft Skills",
      slug: "spoken-english-soft-skills",
      category: "Professional Development Courses",
      shortDescription: "Confidence, interviews, workplace English and personality development.",
      description:
        "A high-impact finishing programme for students preparing for hospital, BPO, retail and campus interviews. Classes in small batches with weekly speaking labs.",
      duration: "3 months",
      durationMonths: 3,
      eligibility: "Open to all",
      type: "HYBRID",
      fees: 8000,
      registrationFee: 300,
      certification: "NSI Soft Skills Certificate",
      careerOpportunities: JSON.stringify(["Improved employability across sectors", "Front-office roles", "Campus interview readiness"]),
      syllabus: JSON.stringify([
        { module: "Spoken English", topics: ["Fluency", "Pronunciation", "Email"] },
        { module: "Career Lab", topics: ["CV", "GD", "Interview"] },
      ]),
      internship: "Mock interview board with industry guests.",
      featured: true,
      seats: 50,
      enrolled: 37,
      image: "/courses/computer.jpg",
      highlights: JSON.stringify(["Small batches", "Interview recordings", "Hindi/Bengali support"]),
    },
  ];

  const courses = [];
  for (const c of coursesData) {
    courses.push(await db.course.create({ data: c }));
  }
  const bySlug = Object.fromEntries(courses.map((c) => [c.slug, c]));

  const adminUser = await db.user.create({
    data: {
      email: "admin@nsisiliguri.edu.in",
      phone: "9876500001",
      passwordHash: hash.admin,
      role: "ADMIN",
      name: "Kavita Agarwal",
      photo: null,
    },
  });
  await db.staff.create({
    data: {
      userId: adminUser.id,
      employeeId: "NSI-ADM-001",
      department: "Administration",
      designation: "Registrar & Admin Head",
    },
  });

  const director = await db.user.create({
    data: {
      email: "director@nsisiliguri.edu.in",
      phone: "9876500002",
      passwordHash: hash.admin,
      role: "ADMIN",
      name: "Col. (Retd.) S.K. Thapa",
    },
  });
  await db.staff.create({
    data: {
      userId: director.id,
      employeeId: "NSI-DIR-001",
      department: "Directorate",
      designation: "Director",
    },
  });

  const counsellor = await db.user.create({
    data: {
      email: "counsellor@nsisiliguri.edu.in",
      phone: "9876543210",
      passwordHash: hash.counsel,
      role: "COUNSELLOR",
      name: "Riya Sharma",
    },
  });
  await db.staff.create({
    data: {
      userId: counsellor.id,
      employeeId: "NSI-CNS-001",
      department: "Admissions",
      designation: "Admission Counsellor",
    },
  });

  const teachersMeta = [
    {
      email: "teacher@nsisiliguri.edu.in",
      name: "Dr. Meera Banerjee",
      emp: "NSI-FAC-001",
      department: "Hospital Management",
      specialization: "Healthcare Administration & Quality",
      qualification: "MBBS, MHA",
      experienceYears: 14,
      bio: "Former hospital quality lead. Mentors NSI hospital-management batches and industry internships.",
      courses: ["diploma-hospital-management", "bha-hospital-administration"],
    },
    {
      email: "amitava.dutta@nsisiliguri.edu.in",
      name: "Prof. Amitava Dutta",
      emp: "NSI-FAC-002",
      department: "Computer & IT",
      specialization: "IT Skills & Web Technologies",
      qualification: "MCA, NET",
      experienceYears: 11,
      bio: "Builds job-ready digital skills for first-generation learners across North Bengal.",
      courses: ["dca", "advanced-it-digital-skills", "web-development", "digital-marketing", "tally-gst"],
    },
    {
      email: "agnes.rai@nsisiliguri.edu.in",
      name: "Sr. Agnes Rai",
      emp: "NSI-FAC-003",
      department: "Paramedical",
      specialization: "Nursing Assistance & Patient Care",
      qualification: "B.Sc Nursing, PGDHHM",
      experienceYears: 16,
      bio: "Two decades of ward and teaching experience. Known for compassionate bedside-skill training.",
      courses: ["dmlt", "patient-care-assistant", "diploma-nursing-assistant", "emt-certificate", "diploma-radiology-imaging"],
    },
    {
      email: "rajesh.pradhan@nsisiliguri.edu.in",
      name: "Rajesh Pradhan",
      emp: "NSI-FAC-004",
      department: "Vocational & Soft Skills",
      specialization: "Communication & Vocational Pedagogy",
      qualification: "MA English, TESOL",
      experienceYears: 9,
      bio: "Runs spoken-English labs and vocational finishing modules.",
      courses: ["spoken-english-soft-skills", "beauty-wellness"],
    },
  ];

  const teacherRecords: Record<string, { id: string; userId: string; name: string }> = {};
  for (const t of teachersMeta) {
    const user = await db.user.create({
      data: {
        email: t.email,
        phone: "98" + Math.floor(10000000 + Math.random() * 89999999),
        passwordHash: hash.teacher,
        role: "TEACHER",
        name: t.name,
      },
    });
    const teacher = await db.teacher.create({
      data: {
        userId: user.id,
        employeeId: t.emp,
        department: t.department,
        specialization: t.specialization,
        qualification: t.qualification,
        experienceYears: t.experienceYears,
        joiningDate: daysAgo(800),
        bio: t.bio,
      },
    });
    teacherRecords[t.email] = { id: teacher.id, userId: user.id, name: t.name };
    for (const slug of t.courses) {
      await db.courseTeacher.create({
        data: { courseId: bySlug[slug].id, teacherId: teacher.id },
      });
    }
  }

  const studentsMeta = [
    {
      email: "student@nsisiliguri.edu.in",
      name: "Ananya Roy",
      gender: "Female",
      course: "diploma-hospital-management",
      city: "Siliguri",
      parentName: "Sanjay Roy",
      batch: "HM-2025A",
      bloodGroup: "B+",
      dob: "2004-03-14",
      progress: 68,
    },
    {
      email: "rohan.sharma@student.nsi.edu.in",
      name: "Rohan Sharma",
      gender: "Male",
      course: "dmlt",
      city: "Jalpaiguri",
      parentName: "Vikash Sharma",
      batch: "DMLT-2024B",
      bloodGroup: "O+",
      dob: "2003-11-02",
      progress: 74,
    },
    {
      email: "priya.tamang@student.nsi.edu.in",
      name: "Priya Tamang",
      gender: "Female",
      course: "patient-care-assistant",
      city: "Kurseong",
      parentName: "Dawa Tamang",
      batch: "PCA-2026A",
      bloodGroup: "A+",
      dob: "2005-07-21",
      progress: 52,
    },
    {
      email: "arjun.das@student.nsi.edu.in",
      name: "Arjun Das",
      gender: "Male",
      course: "dca",
      city: "Siliguri",
      parentName: "Bimal Das",
      batch: "DCA-2025B",
      bloodGroup: "AB+",
      dob: "2004-01-09",
      progress: 81,
    },
    {
      email: "sneha.ghosh@student.nsi.edu.in",
      name: "Sneha Ghosh",
      gender: "Female",
      course: "advanced-it-digital-skills",
      city: "Islampur",
      parentName: "Amit Ghosh",
      batch: "IT-2025A",
      bloodGroup: "B+",
      dob: "2003-05-30",
      progress: 59,
    },
    {
      email: "vikram.chettri@student.nsi.edu.in",
      name: "Vikram Chettri",
      gender: "Male",
      course: "emt-certificate",
      city: "Kalimpong",
      parentName: "Pema Chettri",
      batch: "EMT-2026A",
      bloodGroup: "O-",
      dob: "2002-12-18",
      progress: 44,
    },
    {
      email: "fatima.khatun@student.nsi.edu.in",
      name: "Fatima Khatun",
      gender: "Female",
      course: "diploma-nursing-assistant",
      city: "Islampur",
      parentName: "Abdul Khatun",
      batch: "NA-2025A",
      bloodGroup: "A-",
      dob: "2004-08-11",
      progress: 71,
    },
    {
      email: "debanjan.sen@student.nsi.edu.in",
      name: "Debanjan Sen",
      gender: "Male",
      course: "bha-hospital-administration",
      city: "Siliguri",
      parentName: "Tapas Sen",
      batch: "BHA-2024A",
      bloodGroup: "B+",
      dob: "2003-02-25",
      progress: 63,
    },
  ];

  const studentRecords: {
    id: string;
    userId: string;
    name: string;
    email: string;
    courseSlug: string;
  }[] = [];

  let idx = 1;
  for (const s of studentsMeta) {
    const user = await db.user.create({
      data: {
        email: s.email,
        phone: "98" + String(76000000 + idx),
        passwordHash: hash.student,
        role: "STUDENT",
        name: s.name,
      },
    });
    const course = bySlug[s.course];
    const student = await db.student.create({
      data: {
        userId: user.id,
        studentId: `NSI2026${String(idx).padStart(4, "0")}`,
        dob: s.dob,
        gender: s.gender,
        bloodGroup: s.bloodGroup,
        address: "Ward 12, Sevoke Road area",
        city: s.city,
        state: "West Bengal",
        pincode: "734001",
        parentName: s.parentName,
        parentPhone: "98" + String(77000000 + idx),
        parentEmail: s.email.replace("@", ".parent@"),
        emergencyPhone: "98" + String(78000000 + idx),
        courseId: course.id,
        batch: s.batch,
        admissionDate: daysAgo(120 - idx * 8),
        status: "ACTIVE",
        referralCode: `NSI${s.name.split(" ")[0].toUpperCase()}${idx}`,
      },
    });
    await db.enrollment.create({
      data: {
        studentId: student.id,
        courseId: course.id,
        progress: s.progress,
      },
    });

    const paidRatio = idx % 3 === 0 ? 1 : idx % 3 === 1 ? 0.5 : 0.25;
    const paid = Math.round(course.fees * paidRatio);
    const fee = await db.feeAccount.create({
      data: {
        studentId: student.id,
        courseId: course.id,
        totalAmount: course.fees,
        paidAmount: paid,
        dueAmount: course.fees - paid,
        status: paid === course.fees ? "PAID" : paid > 0 ? "PARTIAL" : "DUE",
      },
    });
    const parts = [
      { label: "Admission / 1st Instalment", amount: Math.round(course.fees * 0.4), due: daysAgo(90) },
      { label: "2nd Instalment", amount: Math.round(course.fees * 0.3), due: daysAgo(20) },
      { label: "Final Instalment", amount: course.fees - Math.round(course.fees * 0.4) - Math.round(course.fees * 0.3), due: daysFromNow(40) },
    ];
    let remaining = paid;
    for (const p of parts) {
      const isPaid = remaining >= p.amount;
      await db.installment.create({
        data: {
          feeAccountId: fee.id,
          label: p.label,
          amount: p.amount,
          dueDate: p.due,
          status: isPaid ? "PAID" : "PENDING",
          paidAt: isPaid ? p.due : null,
        },
      });
      if (isPaid) {
        remaining -= p.amount;
        await db.payment.create({
          data: {
            feeAccountId: fee.id,
            amount: p.amount,
            method: idx % 2 === 0 ? "UPI" : "CARD",
            txnId: `TXN${Date.now()}${idx}${p.label.length}`,
            receiptNo: `RCPT-2026-${idx}${p.label.length}${Math.floor(Math.random() * 90)}`,
            status: "SUCCESS",
            gateway: "MOCK",
            createdAt: p.due,
          },
        });
      }
    }

    studentRecords.push({
      id: student.id,
      userId: user.id,
      name: s.name,
      email: s.email,
      courseSlug: s.course,
    });
    idx++;
  }

  const meera = teacherRecords["teacher@nsisiliguri.edu.in"];
  const amitava = teacherRecords["amitava.dutta@nsisiliguri.edu.in"];
  const agnes = teacherRecords["agnes.rai@nsisiliguri.edu.in"];

  const sessionSpecs = [
    { slug: "diploma-hospital-management", teacherId: meera.id, title: "Hospital OPD Flow", topic: "Front-office to consultant mapping", day: 1, time: "10:00", end: "11:30", mode: "OFFLINE", room: "LH-2" },
    { slug: "diploma-hospital-management", teacherId: meera.id, title: "NABH Quality Circles", topic: "Patient safety indicators", day: 2, time: "14:00", end: "15:30", mode: "ONLINE", room: "Zoom-A", link: "https://meet.nsi.internal/hm-nabh" },
    { slug: "dmlt", teacherId: agnes.id, title: "Haematology Practical", topic: "CBC interpretation drill", day: 1, time: "09:00", end: "11:00", mode: "OFFLINE", room: "Lab-1" },
    { slug: "dca", teacherId: amitava.id, title: "Excel for Offices", topic: "Lookups & dashboards", day: 0, time: "11:00", end: "12:30", mode: "HYBRID", room: "CL-3", link: "https://meet.nsi.internal/dca-excel" },
    { slug: "patient-care-assistant", teacherId: agnes.id, title: "Vital Signs Lab", topic: "BP, pulse, spo2 practice", day: 3, time: "10:00", end: "12:00", mode: "OFFLINE", room: "Skills Lab" },
    { slug: "advanced-it-digital-skills", teacherId: amitava.id, title: "HTML Semantics", topic: "Accessible markup", day: 2, time: "16:00", end: "17:30", mode: "ONLINE", room: "Meet-IT", link: "https://meet.nsi.internal/it-html" },
  ];

  const createdSessions = [];
  for (const s of sessionSpecs) {
    createdSessions.push(
      await db.classSession.create({
        data: {
          courseId: bySlug[s.slug].id,
          teacherId: s.teacherId,
          title: s.title,
          topic: s.topic,
          date: daysFromNow(s.day),
          startTime: s.time,
          endTime: s.end,
          mode: s.mode,
          room: s.room,
          meetingLink: "link" in s ? s.link : null,
          status: s.day < 0 ? "COMPLETED" : "SCHEDULED",
        },
      })
    );
  }

  // historical sessions for attendance
  for (let d = 18; d >= 1; d--) {
    const sess = await db.classSession.create({
      data: {
        courseId: bySlug["diploma-hospital-management"].id,
        teacherId: meera.id,
        title: d % 2 === 0 ? "Hospital Operations" : "Health Information Systems",
        topic: "Regular lecture",
        date: daysAgo(d),
        startTime: "10:00",
        endTime: "11:30",
        mode: d % 3 === 0 ? "ONLINE" : "OFFLINE",
        room: "LH-2",
        status: "COMPLETED",
      },
    });
    for (const st of studentRecords.filter((x) => x.courseSlug === "diploma-hospital-management")) {
      const present = d % 7 !== 0 && !(d === 4 && st.email.includes("ananya") === false);
      await db.attendance.create({
        data: {
          studentId: st.id,
          sessionId: sess.id,
          status: present ? (d % 11 === 0 ? "LATE" : "PRESENT") : "ABSENT",
          markedById: meera.id,
          markedAt: daysAgo(d),
        },
      });
    }
  }

  for (const st of studentRecords) {
    if (st.courseSlug === "diploma-hospital-management") continue;
    for (let d = 10; d >= 1; d--) {
      const sess = await db.classSession.create({
        data: {
          courseId: bySlug[st.courseSlug].id,
          teacherId: st.courseSlug.includes("dca") || st.courseSlug.includes("it") || st.courseSlug.includes("web") ? amitava.id : agnes.id,
          title: "Regular class",
          date: daysAgo(d),
          startTime: "10:00",
          endTime: "11:30",
          mode: "OFFLINE",
          room: "LH-1",
          status: "COMPLETED",
        },
      });
      await db.attendance.create({
        data: {
          studentId: st.id,
          sessionId: sess.id,
          status: d % 6 === 0 ? "ABSENT" : "PRESENT",
          markedById: agnes.id,
        },
      });
    }
  }

  const materials = [
    { slug: "diploma-hospital-management", teacherId: meera.id, title: "Hospital Organisation Chart — Notes", type: "PDF", module: "Module 1", url: "/materials/sample-notes.pdf" },
    { slug: "diploma-hospital-management", teacherId: meera.id, title: "OPD Flow Lecture", type: "VIDEO", module: "Module 2", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "28 min" },
    { slug: "diploma-hospital-management", teacherId: meera.id, title: "NABH Pocket Handbook", type: "EBOOK", module: "Module 3", url: "/materials/sample-notes.pdf" },
    { slug: "dmlt", teacherId: agnes.id, title: "Lab Safety SOP", type: "PDF", module: "Module 1", url: "/materials/sample-notes.pdf" },
    { slug: "dca", teacherId: amitava.id, title: "Excel Shortcuts Sheet", type: "NOTE", module: "MS Office", url: "/materials/sample-notes.pdf" },
    { slug: "dca", teacherId: amitava.id, title: "Computer Fundamentals — Video", type: "VIDEO", module: "IT Fundamentals", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "18 min" },
    { slug: "patient-care-assistant", teacherId: agnes.id, title: "Vital Signs Checklist", type: "PDF", module: "Clinical Skills", url: "/materials/sample-notes.pdf" },
    { slug: "advanced-it-digital-skills", teacherId: amitava.id, title: "HTML Crash Notes", type: "PDF", module: "Web Foundations", url: "/materials/sample-notes.pdf" },
  ];
  for (const m of materials) {
    await db.material.create({
      data: {
        courseId: bySlug[m.slug].id,
        teacherId: m.teacherId,
        title: m.title,
        type: m.type,
        module: m.module,
        url: m.url,
        duration: "duration" in m ? (m as { duration?: string }).duration : null,
        description: "Official NSI learning resource. For enrolled students only.",
      },
    });
  }

  const a1 = await db.assignment.create({
    data: {
      courseId: bySlug["diploma-hospital-management"].id,
      teacherId: meera.id,
      title: "Case study: Reduce OPD waiting time",
      description: "Visit a local clinic or use the NSI case pack. Propose a 5-point plan to cut average waiting time by 20%. Submit a 800–1000 word report.",
      dueDate: daysFromNow(6),
      maxMarks: 50,
    },
  });
  await db.assignment.create({
    data: {
      courseId: bySlug["diploma-hospital-management"].id,
      teacherId: meera.id,
      title: "Medical records audit checklist",
      description: "Prepare a 15-item audit checklist for an IPD file.",
      dueDate: daysAgo(4),
      maxMarks: 30,
    },
  });
  await db.assignmentSubmission.create({
    data: {
      assignmentId: a1.id,
      studentId: studentRecords[0].id,
      content: "Draft outline submitted — will attach full report after hospital visit.",
      status: "SUBMITTED",
    },
  });
  await db.assignment.create({
    data: {
      courseId: bySlug["dca"].id,
      teacherId: amitava.id,
      title: "Excel dashboard for a clinic",
      description: "Build a one-sheet dashboard with patient counts and fee collection.",
      dueDate: daysFromNow(10),
      maxMarks: 40,
    },
  });

  const hmQuestions = JSON.stringify([
    {
      id: "q1",
      q: "NABH is primarily associated with:",
      options: ["Hospital quality accreditation", "Drug pricing", "Medical insurance only", "Ayushman card printing"],
      answer: 0,
      marks: 10,
    },
    {
      id: "q2",
      q: "OPD stands for:",
      options: ["Out-Patient Department", "On-Patient Desk", "Open Public Desk", "Official Patient Directory"],
      answer: 0,
      marks: 10,
    },
    {
      id: "q3",
      q: "A TPA in hospital billing usually refers to:",
      options: ["Third Party Administrator", "Total Patient Audit", "Triage Priority Assistant", "Tax Paid Amount"],
      answer: 0,
      marks: 10,
    },
    {
      id: "q4",
      q: "Which document is most critical at discharge?",
      options: ["Discharge summary", "Canteen coupon", "Visitor pass", "Parking slip"],
      answer: 0,
      marks: 10,
    },
    {
      id: "q5",
      q: "CSSD in a hospital is related to:",
      options: ["Sterile supplies", "Cafeteria", "Security", "Accounts"],
      answer: 0,
      marks: 10,
    },
    {
      id: "q6",
      q: "In patient communication, the first priority is:",
      options: ["Dignity and clarity", "Speed of billing", "Marketing packages", "Social media consent"],
      answer: 0,
      marks: 10,
    },
    {
      id: "q7",
      q: "EMR stands for:",
      options: ["Electronic Medical Record", "Emergency Mobile Radio", "External Medical Review", "Eastern Medical Region"],
      answer: 0,
      marks: 10,
    },
    {
      id: "q8",
      q: "A quality indicator for OPD might be:",
      options: ["Average waiting time", "Number of trees on campus", "Canteen menu length", "Staff birthdays"],
      answer: 0,
      marks: 10,
    },
    {
      id: "q9",
      q: "Informed consent is required before:",
      options: ["Invasive procedures", "Issuing a visitor pass", "Tea break", "Library entry"],
      answer: 0,
      marks: 10,
    },
    {
      id: "q10",
      q: "Siliguri hospitals typically serve patients from:",
      options: ["North Bengal and the Northeast corridor", "Only Kolkata", "Only Sikkim", "Only tea gardens"],
      answer: 0,
      marks: 10,
    },
  ]);

  const exam1 = await db.exam.create({
    data: {
      courseId: bySlug["diploma-hospital-management"].id,
      teacherId: meera.id,
      title: "Module 1 — Hospital Systems Quiz",
      type: "QUIZ",
      durationMin: 20,
      totalMarks: 100,
      passingMarks: 40,
      startAt: daysAgo(2),
      endAt: daysFromNow(14),
      questions: hmQuestions,
    },
  });
  await db.exam.create({
    data: {
      courseId: bySlug["diploma-hospital-management"].id,
      teacherId: meera.id,
      title: "Mid-term Mock Test",
      type: "MOCK",
      durationMin: 30,
      totalMarks: 100,
      passingMarks: 40,
      startAt: daysFromNow(5),
      endAt: daysFromNow(20),
      questions: hmQuestions,
    },
  });
  await db.examAttempt.create({
    data: {
      examId: exam1.id,
      studentId: studentRecords[0].id,
      answers: JSON.stringify({ q1: 0, q2: 0, q3: 0, q4: 0, q5: 1, q6: 0, q7: 0, q8: 0, q9: 0, q10: 0 }),
      score: 90,
      percentage: 90,
      grade: "A+",
      submittedAt: daysAgo(1),
      status: "GRADED",
    },
  });

  await db.exam.create({
    data: {
      courseId: bySlug["dca"].id,
      teacherId: amitava.id,
      title: "MS Office Practical Quiz",
      type: "MCQ",
      durationMin: 15,
      totalMarks: 50,
      passingMarks: 20,
      startAt: daysAgo(1),
      endAt: daysFromNow(10),
      questions: JSON.stringify([
        { id: "d1", q: "Which Excel function adds a range?", options: ["SUM", "ADD", "PLUS", "TOTAL"], answer: 0, marks: 10 },
        { id: "d2", q: "Ctrl + C is used to:", options: ["Copy", "Cut", "Close", "Centre"], answer: 0, marks: 10 },
        { id: "d3", q: "A slide show is created in:", options: ["PowerPoint", "Notepad", "Paint", "Tally"], answer: 0, marks: 10 },
        { id: "d4", q: "Mail merge is a feature of:", options: ["MS Word", "VLC", "Chrome", "Zoom"], answer: 0, marks: 10 },
        { id: "d5", q: "Phishing is a type of:", options: ["Cyber threat", "Printer error", "Font style", "Shortcut"], answer: 0, marks: 10 },
      ]),
    },
  });

  await db.certificate.create({
    data: {
      studentId: studentRecords[3].id,
      courseId: bySlug["dca"].id,
      certNo: "NSI-CERT-2025-10421",
      issueDate: daysAgo(40),
      duration: "12 months",
      grade: "A",
      verifyToken: "nsi-ver-dca-arjun-10421",
    },
  });

  await db.admission.createMany({
    data: [
      {
        applicationNo: "NSI2026100451",
        courseId: bySlug["diploma-hospital-management"].id,
        fullName: "Moumita Paul",
        email: "moumita.paul@gmail.com",
        phone: "9832011122",
        dob: "2005-04-12",
        gender: "Female",
        city: "Siliguri",
        state: "West Bengal",
        pincode: "734001",
        parentName: "Alok Paul",
        parentPhone: "9832011123",
        qualification: "HS (Arts)",
        lastInstitution: "Siliguri Girls' HS",
        yearOfPassing: "2024",
        percentage: "72",
        status: "PENDING",
      },
      {
        applicationNo: "NSI2026100452",
        courseId: bySlug["dmlt"].id,
        fullName: "Bikash Oraon",
        email: "bikash.oraon@gmail.com",
        phone: "9641400011",
        city: "Naxalbari",
        state: "West Bengal",
        qualification: "HS (Science)",
        percentage: "61",
        status: "UNDER_REVIEW",
      },
      {
        applicationNo: "NSI2026100388",
        courseId: bySlug["dca"].id,
        fullName: "Ankita Sharma",
        email: "ankita.s@gmail.com",
        phone: "9733002211",
        city: "Matigara",
        qualification: "Madhyamik",
        status: "APPROVED",
        remarks: "Eligible. Fee payment pending.",
        reviewedBy: adminUser.id,
        reviewedAt: daysAgo(2),
      },
      {
        applicationNo: "NSI2026100310",
        courseId: bySlug["patient-care-assistant"].id,
        fullName: "Raju Barman",
        email: "raju.barman@gmail.com",
        phone: "9002001122",
        city: "Bagdogra",
        status: "REJECTED",
        remarks: "Incomplete documents — asked to reapply.",
        reviewedBy: adminUser.id,
        reviewedAt: daysAgo(8),
      },
    ],
  });

  await db.notice.createMany({
    data: [
      {
        title: "Summer admission 2026 is open",
        content: "Applications are open for Hospital Management, Paramedical, Computer and Vocational programmes. Early-bird scholarship of ₹2,000 on selected diplomas till 15 September 2026.",
        audience: "ALL",
        priority: "HIGH",
        category: "ADMISSION",
        isPinned: true,
      },
      {
        title: "Independence Day celebration on campus",
        content: "Flag hoisting at 8:30 AM on 15 August followed by a skill exhibition in the atrium. All students in uniform.",
        audience: "ALL",
        priority: "NORMAL",
        category: "EVENT",
      },
      {
        title: "Fee reminder — 2nd instalment",
        content: "Students with pending 2nd instalment are requested to clear dues by the 25th to avoid late fee of ₹200.",
        audience: "STUDENT",
        priority: "HIGH",
        category: "FEE",
      },
      {
        title: "Hospital visit — HM batch",
        content: "Diploma in Hospital Management students will visit a partner hospital on Friday. Assemble at 8:15 AM near the Sevoke Road gate. ID card compulsory.",
        audience: "STUDENT",
        priority: "NORMAL",
        category: "GENERAL",
      },
      {
        title: "Faculty meeting — Saturday 11 AM",
        content: "Agenda: mid-term assessment blueprint and internship mapping.",
        audience: "TEACHER",
        priority: "NORMAL",
        category: "GENERAL",
      },
    ],
  });

  for (const st of studentRecords.slice(0, 4)) {
    await db.notification.createMany({
      data: [
        {
          userId: st.userId,
          title: "Welcome to NSI Siliguri",
          body: "Your student portal is active. Complete your profile and download the digital ID card.",
          type: "INFO",
          link: "/student/profile",
        },
        {
          userId: st.userId,
          title: "New study material uploaded",
          body: "Your faculty added notes for this week’s module.",
          type: "MATERIAL",
          link: "/student/learning",
        },
      ],
    });
  }
  await db.notification.create({
    data: {
      userId: studentRecords[0].userId,
      title: "Fee reminder",
      body: "Your next instalment is approaching. Pay online to download the receipt instantly.",
      type: "FEE",
      link: "/student/fees",
    },
  });

  await db.message.createMany({
    data: [
      {
        fromId: meera.userId,
        toId: studentRecords[0].userId,
        content: "Ananya, please carry your ID card and a notebook for Friday’s hospital visit. We leave at 8:15 sharp.",
        isRead: true,
      },
      {
        fromId: studentRecords[0].userId,
        toId: meera.userId,
        content: "Thank you, Ma’am. I will be there. Can I submit the OPD case study after the visit?",
        isRead: true,
      },
      {
        fromId: meera.userId,
        toId: studentRecords[0].userId,
        content: "Yes — that will actually make the report stronger. Submit by next Tuesday.",
        isRead: false,
      },
    ],
  });

  await db.enquiry.createMany({
    data: [
      {
        name: "Sourav Mitra",
        phone: "9832450099",
        email: "sourav.m@gmail.com",
        course: "Diploma in Hospital Management",
        message: "Is there a weekend batch? I work at a nursing home in Matigara.",
        status: "NEW",
      },
      {
        name: "Purnima Devi",
        phone: "9002567811",
        course: "DMLT",
        message: "My daughter scored 48% in HS Science. Is she eligible?",
        status: "CONTACTED",
        assignedTo: counsellor.id,
      },
    ],
  });

  await db.event.createMany({
    data: [
      {
        title: "Career Guidance Day — Healthcare & IT",
        description: "Counsellors and alumni talk through course-to-career maps. Parents welcome.",
        date: daysFromNow(9),
        venue: "NSI Auditorium, Sevoke Road",
        category: "Career",
        image: "/brand/hero-campus.jpg",
      },
      {
        title: "Blood donation camp with partner hospital",
        description: "Students and staff can donate. Certificates of appreciation will be issued.",
        date: daysFromNow(18),
        venue: "Campus lawn",
        category: "Community",
        image: "/courses/healthcare.jpg",
      },
      {
        title: "Digital Skills Hack-afternoon",
        description: "Build a one-page site for a local shop. Prizes for the top three teams.",
        date: daysFromNow(27),
        venue: "Computer Lab CL-3",
        category: "IT",
        image: "/courses/computer.jpg",
      },
    ],
  });

  await db.galleryItem.createMany({
    data: [
      { title: "Campus morning", image: "/brand/hero-campus.jpg", category: "Campus" },
      { title: "Hospital management lecture", image: "/courses/hospital-mgmt.jpg", category: "Academics" },
      { title: "Paramedical lab", image: "/courses/paramedical.jpg", category: "Labs" },
      { title: "Computer lab", image: "/courses/computer.jpg", category: "Labs" },
      { title: "Healthcare skills practice", image: "/courses/healthcare.jpg", category: "Skills" },
    ],
  });

  await db.testimonial.createMany({
    data: [
      {
        name: "Ananya Roy",
        role: "Student, Hospital Management",
        course: "Diploma in Hospital Management",
        quote: "NSI made hospital administration feel real — not just theory. The Siliguri hospital visit changed how I see patient flow.",
        rating: 5,
      },
      {
        name: "Arjun Das",
        role: "Alumni, DCA",
        course: "DCA",
        quote: "I joined with almost no computer background. Today I handle billing and Excel at a Sevoke Road clinic.",
        rating: 5,
      },
      {
        name: "Fatima Khatun",
        role: "Student, Nursing Assistant",
        course: "Diploma in Nursing Assistant",
        quote: "Teachers explain in Hindi and Bengali when needed. I never felt left behind.",
        rating: 5,
      },
      {
        name: "Priya Tamang",
        role: "Student, Patient Care",
        course: "Patient Care Assistant",
        quote: "The skills lab is the best part. I practised vitals until I was confident enough for internship.",
        rating: 4,
      },
    ],
  });

  await db.fAQ.createMany({
    data: [
      { sortOrder: 1, category: "Admission", question: "How do I apply for admission?", answer: "Tap Apply Now, choose a course, fill personal and academic details, upload documents and submit. You will receive an application number instantly." },
      { sortOrder: 2, category: "Admission", question: "What documents are required?", answer: "Recent photograph, signature, Class 10 admit/marksheet, last qualification marksheet, Aadhaar (masked), and category certificate if applicable." },
      { sortOrder: 3, category: "Fees", question: "Can I pay fees in instalments?", answer: "Yes. Most diplomas allow 2–3 instalments. Pay online from the Fees tab and download GST-style receipts." },
      { sortOrder: 4, category: "Classes", question: "Are classes online or offline?", answer: "NSI runs a hybrid model. Core practicals are on campus in Siliguri; theory and doubt sessions are also offered online." },
      { sortOrder: 5, category: "Placement", question: "Do you guarantee a job?", answer: "We do not sell fake guarantees. We provide internship mapping, interview preparation and introductions to partner hospitals, labs and offices across North Bengal." },
      { sortOrder: 6, category: "Language", question: "In which languages are classes held?", answer: "English is the academic language. Faculty support Hindi and Bengali so first-generation learners are comfortable." },
    ],
  });

  await db.setting.createMany({
    data: [
      { key: "institute_name", value: "Northern Skill Institute Siliguri" },
      { key: "tagline", value: "Your Gateway to Higher Education & Professional Skills" },
      { key: "address", value: "2/1, Gopa Sarkar Street, Baghajatin Colony, Siliguri, Darjeeling, West Bengal 734003" },
      { key: "phone", value: "+91 85091 95848" },
      { key: "whatsapp", value: "+91 85091 95848" },
      { key: "email", value: "thevoiceofsiliguri@gmail.com" },
      { key: "website", value: "https://sites.google.com/view/www-northernskillinstitute-com/home" },
      { key: "facebook", value: "https://www.facebook.com/profile.php?id=61593004019053" },
      { key: "offer_banner", value: "Admissions open — UG & PG, paramedical, computer, spoken English & skill courses. Call / WhatsApp 85091 95848" },
      { key: "hero_kicker", value: "Baghajatin Colony • Siliguri • Darjeeling" },
    ],
  });

  await db.auditLog.createMany({
    data: [
      { userId: adminUser.id, action: "LOGIN", entity: "User", entityId: adminUser.id, details: "Seeded admin login trail" },
      { userId: adminUser.id, action: "APPROVE", entity: "Admission", entityId: "NSI2026100388", details: "Approved Ankita Sharma — DCA" },
      { userId: meera.userId, action: "UPLOAD", entity: "Material", details: "Uploaded Hospital Organisation Chart notes" },
    ],
  });

  await db.referral.create({
    data: {
      code: studentRecords[0] ? "NSIANANYA1" : "NSIREF1",
      ownerStudent: studentRecords[0].id,
      status: "ACTIVE",
      reward: "₹1,000 fee credit after referee enrols",
    },
  });

  console.log("NSI Siliguri database seeded.");
  console.log("Admin      admin@nsisiliguri.edu.in / Nsi@Admin2026");
  console.log("Teacher    teacher@nsisiliguri.edu.in / Nsi@Teach2026");
  console.log("Student    student@nsisiliguri.edu.in / Nsi@Student2026");
  console.log("Counsellor counsellor@nsisiliguri.edu.in / Nsi@Counsel2026");
}

main()
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
