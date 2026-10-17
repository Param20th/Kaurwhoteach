export interface NavLink {
  label: string;
  href: string;
}

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlight: string;
  iconName: string;
}

export interface TeacherStat {
  value: string;
  label: string;
  sublabel: string;
}

export interface TestimonialItem {
  id: string;
  studentName: string;
  gradeBoard: string;
  result: string;
  quote: string;
  parentNote?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteConfig {
  brand: string;
  tagline: string;
  contactEmail: string;
  whatsappNumber: string;
  zoomPlatform: string;
  grades: string;
  curriculums: string[];
  scheduleOptions: string[];
}

export const siteConfig: SiteConfig & { whatsappDisplay: string } = {
  brand: "Kaurwhoteach",
  tagline: "Mathematics, Made Beautifully Simple.",
  contactEmail: "enquiry@kaurwhoteach.com",
  whatsappNumber: "916398100010",
  whatsappDisplay: "+91 6398100010",
  zoomPlatform: "Live Interactive via Zoom",
  grades: "Classes 6–12",
  curriculums: ["CBSE", "ICSE", "State Board", "Canadian Curriculum", "Other / International"],
  scheduleOptions: ["Weekday Evenings", "Weekend Mornings", "Custom Flexible Schedule"],
};

export const teacherProfile = {
  name: "Ms. Kaur",
  brandRole: "Senior Mathematics Specialist & Founder",
  qualifications: [
    { title: "M.Sc. in Mathematics", description: "Advanced theoretical & applied mathematics foundation" },
    { title: "B.Ed. in Mathematics", description: "Certified pedagogical training for grades 6 to 12" },
    { title: "Gold Medalist in Mathematics", description: "Top academic honor for mathematical excellence" },
    { title: "Canadian-Level Curriculum Expertise", description: "Hands-on experience with North American & Canadian curriculum standards" },
    { title: "Conceptual & Practical Focus", description: "Reasoning-first pedagogy eliminating formula memorization anxiety" },
  ],
  philosophy:
    "Mathematics becomes easier when students understand the reasoning behind every concept. Through practical examples, patient guidance, and personalized instruction, our teaching approach transforms complicated problems into clear, achievable steps.",
  corePillars: [
    "Practical step-by-step explanations",
    "Deep conceptual understanding over memorization",
    "Tailored to individual learning speeds",
    "Active student confidence-building",
    "Real-world mathematical reasoning",
  ],
};

export const teacherStats: TeacherStat[] = [
  {
    value: "1000+",
    label: "Students Taught",
    sublabel: "Personalized online sessions across grades 6–12",
  },
  {
    value: "3 Years",
    label: "Teaching Track Record",
    sublabel: "Dedicated focus on conceptual mastery",
  },
  {
    value: "100%",
    label: "Passing Rate",
    sublabel: "Demonstrated academic improvement and exam confidence",
  },
];

export const featuresList: FeatureItem[] = [
  {
    id: "classes-6-12",
    number: "01",
    title: "Mathematics for Classes 6–12",
    description:
      "Structured mathematics instruction covering foundational concepts through advanced school-level topics, bridging grade transitions smoothly.",
    highlight: "Strictly Mathematics Specialization",
    iconName: "Compass",
  },
  {
    id: "flexible-timings",
    number: "02",
    title: "Flexible Class Timings",
    description:
      "Thoughtfully coordinated session timings designed to fit alongside students' daily school routines and extracurricular commitments without burnout.",
    highlight: "Student-Friendly Scheduling",
    iconName: "Clock",
  },
  {
    id: "live-zoom",
    number: "03",
    title: "Live Online Classes via Zoom",
    description:
      "Interactive, instructor-led live mathematics sessions with dynamic screen-sharing, collaborative whiteboard problem-solving, and live questions.",
    highlight: "Real-Time Instruction, Not Recorded",
    iconName: "Video",
  },
  {
    id: "doubt-solving",
    number: "04",
    title: "One-on-One Doubt Solving",
    description:
      "Dedicated individual doubt-clearing sessions where students can dissect difficult homework problems and clarify lingering uncertainties without hesitation.",
    highlight: "Safe, Patient Learning Space",
    iconName: "MessageCircleCheck",
  },
  {
    id: "practical-conceptual",
    number: "05",
    title: "Practical & Conceptual Learning",
    description:
      "Step-by-step explanations that unveil the 'why' behind formulas, connecting abstract algebraic and geometric rules to tangible geometric proofs.",
    highlight: "Reasoning Over Memorization",
    iconName: "BrainCircuit",
  },
  {
    id: "personalized-attention",
    number: "06",
    title: "Personalized Attention",
    description:
      "Targeted instruction adapted specifically to the student's school curriculum, examination schedule, pace of comprehension, and unique areas of challenge.",
    highlight: "Bespoke Grade Roadmaps",
    iconName: "UserCheck",
  },
];

export const testimonialsList: TestimonialItem[] = [
  {
    id: "aarav-cbse-10",
    studentName: "Aarav Sharma",
    gradeBoard: "Class 10 · CBSE Board",
    result: "Scored 97/100 in Board Exams (Jumped from 68%)",
    quote:
      "Before joining Ms. Kaur's classes, I dreaded trigonometry and circles. She explained proofs like visual stories rather than equations to memorize. In board exams, I finished 20 minutes early with total confidence.",
    parentNote: "Parent (New Delhi): 'Her patience and constant feedback turned my son’s most feared subject into his highest score.'",
  },
  {
    id: "simran-grade-12",
    studentName: "Simranpreet K.",
    gradeBoard: "Class 12 · CBSE & Calculus",
    result: "98% in Mathematics & Cleared University Cutoff",
    quote:
      "Calculus and 3D vectors looked intimidating until Ms. Kaur showed me how derivatives and integrals relate geometrically. Her one-on-one doubt sessions before preliminary exams were game-changers.",
    parentNote: "Parent (Chandigarh): 'Ms. Kaur's Gold Medalist background shows in how cleanly she explains tricky proofs.'",
  },
  {
    id: "rohan-canadian",
    studentName: "Rohan D.",
    gradeBoard: "Grade 11 & 12 · Ontario Curriculum (MHF4U)",
    result: "Achieved 94% in Advanced Functions",
    quote:
      "Living in Canada, it was tough finding a tutor who deeply understood both North American curriculum pacing and Indian-style mathematical rigor. Ms. Kaur tailored every lesson to my Canadian school syllabus flawlessly.",
    parentNote: "Parent (Brampton, ON): 'Flexible timing across time zones made weekly classes seamless for our daughter.'",
  },
];

export const faqList: FaqItem[] = [
  {
    question: "Which grade levels and educational boards are supported?",
    answer:
      "We strictly specialize in Classes 6 through 12. We support CBSE, ICSE, State Boards, Canadian Provincial Curricula (Ontario MCR3U/MHF4U/MCV4U, British Columbia, Alberta), as well as AP Calculus and International Baccalaureate (IB) standard levels.",
  },
  {
    question: "How do live online Zoom classes work?",
    answer:
      "Classes are conducted live over Zoom using high-resolution digital writing tablets and interactive whiteboards. Every step of a problem is written by hand in real time, allowing students to ask questions at any point just like in a physical classroom.",
  },
  {
    question: "Are classes 1-on-1 or conducted in batches?",
    answer:
      "We offer both customized 1-on-1 tutoring for focused individual attention, as well as ultra-small batches (maximum 4–6 students) grouped strictly by grade and curriculum to ensure personalized attention for every student.",
  },
  {
    question: "What happens if a student misses a scheduled class?",
    answer:
      "All students receive comprehensive digital handwritten session notes and problem worksheets. For missed classes, catch-up check-ins and recorded recaps are coordinated so the student never falls behind.",
  },
  {
    question: "How is student progress monitored and shared with parents?",
    answer:
      "Regular milestone assessments are administered after every unit. Parents receive concise monthly performance updates on concept mastery, test readiness, and areas requiring reinforcement.",
  },
  {
    question: "What is the fee structure and how do we enroll?",
    answer:
      "Tuition fees are structured transparently based on grade level (6–8, 9–10, or 11–12), curriculum standard, and frequency of weekly sessions. Simply fill out the enquiry form below or message directly on WhatsApp to receive a detailed fee breakdown and schedule an introductory consultation.",
  },
];
