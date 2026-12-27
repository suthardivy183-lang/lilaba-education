export interface ProgramItem {
  id: string
  category: string
  dotColor: string
  title: string
  grades: string
  boards: string[]
  summary: string
  image: string
  imageAlt: string
  featured?: boolean
  batchSize: string
  schedule: string
  monthlyFee: string
  subjects: string[]
  highlights: string[]
}

export interface PillarItem {
  id: 'clarity' | 'attention' | 'confidence'
  title: string
  subtitle: string
}

export interface ShowcaseFeature {
  id: 'adaptive' | 'mentors' | 'focused' | 'reports'
  title: string
  description: string
}

export interface RoutineStep {
  number: string
  title: string
  description: string
  badgeBg: string
  badgeText: string
}

export interface FeaturedStory {
  id: string
  eyebrow: string
  quote: string
  author: string
  role: string
  metricValue: string
  metricLabel: string
  image: string
  imageAlt: string
  avatarInitials: string
}

export interface ParentReview {
  id: string
  quote: string
  author: string
  role: string
  starColor: string
}

export interface BatchScheduleTrack {
  id: string
  tabLabel: string
  gradePreset: string
  title: string
  boardsLabel: string
  monthlyFee: number
  annualMonthlyFee: number
  batchCap: string
  mentorRatio: string
  weeklySchedule: { days: string; focus: string }[]
  slots: { label: string; time: string; seatsLeft: number }[]
  included: string[]
}

export interface TopperHighlight {
  name: string
  score: string
  detail: string
  badgeBg: string
  badgeText: string
}

export interface ImpactMetric {
  label: string
  to: number
  decimals?: number
  suffix: string
  note: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const SITE_META = {
  brandName: 'Lilaba Education',
  tagline: 'Personalised, teacher-led tuition classes helping curious students rise higher — one clear concept at a time.',
  address: '2nd Floor, Vidya Complex, Near Navrangpura Circle, Ahmedabad',
  phone: '+91 98250 41280',
  email: 'admissions@lilabaeducation.in',
  timings: 'Mon – Sat · 7:30 AM – 8:00 PM',
  familiesCount: '1,200+ families',
  ratingScore: '4.9',
  reviewsCount: '480+ reviews',
}

export const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Timings', href: '#batch-schedule' },
  { label: 'Why Lilaba', href: '#why-lilaba' },
  { label: 'Results', href: '#results' },
  { label: 'FAQ', href: '#faq' },
]

export const HERO_PILLARS: PillarItem[] = [
  {
    id: 'clarity',
    title: 'Concept Clarity',
    subtitle: '(Fundamentals before formulas)',
  },
  {
    id: 'attention',
    title: 'Small Batches',
    subtitle: '(Max 15 students per mentor)',
  },
  {
    id: 'confidence',
    title: 'Exam Readiness',
    subtitle: '(Weekly tests & mock drills)',
  },
]

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'foundation',
    category: 'STD 1 – 5 · FOUNDATION',
    dotColor: '#D4653F',
    title: 'Foundation Explorers',
    grades: 'Classes 1 to 5',
    boards: ['CBSE', 'GSEB', 'ICSE'],
    summary:
      'Strong reading fluency, mental arithmetic, neat writing habits, and joyful daily homework guidance that builds early academic confidence.',
    image: '/images/program-foundation.jpg',
    imageAlt: 'Two smiling primary school students with backpacks holding illustrated books',
    featured: true,
    batchSize: 'Max 12 students',
    schedule: 'Mon – Fri · 1.5 hrs daily',
    monthlyFee: '₹2,200 / month',
    subjects: ['English Grammar & Reading', 'Mental & School Maths', 'Environmental Studies', 'Handwriting & Logic'],
    highlights: [
      'Zero rote memorisation — visual and story-led explanations',
      'Daily school homework review + concept reinforcement',
      'Monthly parent-teacher notebook check-in',
    ],
  },
  {
    id: 'middle-school',
    category: 'STD 6 – 8 · CORE MASTERY',
    dotColor: '#3B6AF5',
    title: 'Middle School Mastery',
    grades: 'Classes 6 to 8',
    boards: ['CBSE', 'GSEB', 'ICSE'],
    summary:
      'Step-by-step algebra, geometry, science experiments, and structured answer-writing so students transition smoothly into high school.',
    image: '/images/program-middle.jpg',
    imageAlt: 'Curious student exploring colorful geometric math blocks',
    featured: true,
    batchSize: 'Max 14 students',
    schedule: 'Mon – Sat · 2 hrs daily',
    monthlyFee: '₹2,800 / month',
    subjects: ['Mathematics', 'General Science', 'English & Comprehension', 'Social Science Basics'],
    highlights: [
      'NCERT & State Board line-by-line conceptual coverage',
      'Dedicated Friday doubt-clearing & practice sheet lab',
      'Bi-weekly chapter quizzes with WhatsApp parent summary',
    ],
  },
  {
    id: 'board-excellence',
    category: 'STD 9 – 10 · BOARD PREP',
    dotColor: '#E07A40',
    title: 'Board Excellence',
    grades: 'Classes 9 & 10',
    boards: ['CBSE', 'GSEB'],
    summary:
      'Disciplined board preparation with past-paper marathons, step-marking strategy, and personal error notebooks for 95%+ scores.',
    image: '/images/program-boards.jpg',
    imageAlt: 'Three high school students studying together around a sunlit classroom table',
    batchSize: 'Max 15 students',
    schedule: 'Mon – Sat · 2.5 hrs daily',
    monthlyFee: '₹3,600 / month',
    subjects: ['Mathematics (Standard & Basic)', 'Physics, Chemistry & Biology', 'English Literature & Grammar', 'Social Studies'],
    highlights: [
      'Full syllabus completion by November + 3 rounds of full prelims',
      'Individual answer-sheet review for board presentation marks',
      'One-on-one remedial sessions for weak chapters',
    ],
  },
  {
    id: 'senior-secondary',
    category: 'STD 11 – 12 · SCIENCE & COMMERCE',
    dotColor: '#D99B26',
    title: 'Science & Commerce Studio',
    grades: 'Classes 11 & 12',
    boards: ['CBSE', 'GSEB'],
    summary:
      'Deep subject mentorship in Physics, Chemistry, Maths, Biology, Accounts, and Economics paired with competitive entrance fundamentals.',
    image: '/images/program-senior.jpg',
    imageAlt: 'Mentor guiding a senior secondary student through a notebook diagram',
    batchSize: 'Max 15 students',
    schedule: 'Mon – Sat · 3 hrs daily',
    monthlyFee: '₹4,500 / month',
    subjects: ['Physics & Chemistry', 'Mathematics / Biology', 'Accountancy & Statistics', 'Economics & Business Studies'],
    highlights: [
      'Subject-specialist faculty with 10+ years of board evaluation experience',
      'Board + GUJCET / JEE / NEET foundation problem banks',
      'Weekly timed mock exams with detailed topic analytics',
    ],
  },
  {
    id: 'olympiad-focus',
    category: 'OLYMPIADS & STUDY SKILLS',
    dotColor: '#1E7A56',
    title: 'Calm & Focus Lab',
    grades: 'Classes 4 to 10',
    boards: ['SOF', 'NTSE', 'Vedic Maths'],
    summary:
      'Speed arithmetic, logical reasoning, note-taking systems, and calm exam-hall habits that eliminate silly mistakes and test anxiety.',
    image: '/images/program-olympiad.jpg',
    imageAlt: 'Focused young student smiling calmly at a tidy sunlit study desk',
    batchSize: 'Max 12 students',
    schedule: 'Sat & Sun · Weekend Studio',
    monthlyFee: '₹1,500 / month',
    subjects: ['Logical Reasoning', 'Vedic & Speed Maths', 'Science Olympiad Prep', 'Memory & Time Management'],
    highlights: [
      'Practical focus techniques for distraction-free home study',
      'SOF IMO, NSO & National Olympiad mock paper practice',
      'Builds independent revision discipline without parent nagging',
    ],
  },
]

export const SHOWCASE_FEATURES: ShowcaseFeature[] = [
  {
    id: 'adaptive',
    title: 'Adapts to every learner',
    description:
      'Whether your child needs extra patience on fractions or harder Olympiad problems, teachers pace worksheets to match their exact level.',
  },
  {
    id: 'mentors',
    title: 'Real teachers on call',
    description:
      'No crowded 60-student halls or recorded videos. Every student knows their subject mentor by name and gets doubts solved the very same day.',
  },
  {
    id: 'focused',
    title: 'Calm, phone-free classrooms',
    description:
      'Bright sunlit rooms, tidy desks, and a zero-distraction study culture designed purely around deep understanding and warm encouragement.',
  },
  {
    id: 'reports',
    title: 'Clear weekly parent reports',
    description:
      'Every Sunday evening you receive attendance, chapter test marks, and exact topics to revise — written in plain, honest language.',
  },
]

export const ROUTINE_STEPS: RoutineStep[] = [
  {
    number: '01',
    title: 'Meet your mentor',
    description:
      'A friendly 25-minute diagnostic session helps us understand your child’s foundation, comfort level, and upcoming school syllabus.',
    badgeBg: '#FDECE4',
    badgeText: '#9B3A1B',
  },
  {
    number: '02',
    title: 'Join the right small batch',
    description:
      'Students are placed in a focused group of at most 15 peers from the same board and grade, with a clear weekly chapter calendar.',
    badgeBg: '#E6F0FE',
    badgeText: '#2A5BD7',
  },
  {
    number: '03',
    title: 'Learn, practice, solve live',
    description:
      'Concepts are taught visually first, followed by guided classwork and daily doubt counters so no question goes home unanswered.',
    badgeBg: '#EFE9FD',
    badgeText: '#6A44C4',
  },
  {
    number: '04',
    title: 'Grow with weekly feedback',
    description:
      'Chapter tests, paper-review clinics, and Sunday parent summaries keep families aligned — celebrating steady wins all year.',
    badgeBg: '#E4F3EB',
    badgeText: '#176646',
  },
]

export const FEATURED_STORIES: FeaturedStory[] = [
  {
    id: 'aarav-story',
    eyebrow: 'Parent Story · Class 10 CBSE',
    quote:
      '“Aarav went from dreading Maths tests to solving past board papers on Sunday mornings and scoring 96% in Class 10. Lilaba Education gave him the calm confidence we couldn’t.”',
    author: 'Priya & Rajesh Patel',
    role: 'Parents of Aarav · Class 10 CBSE (96.4% aggregate)',
    metricValue: '+28% jump',
    metricLabel: 'in Maths & Science within 6 months',
    image: '/images/family-story.jpg',
    imageAlt: 'Proud parents reviewing a neat math notebook with their smiling teenage son at home',
    avatarInitials: 'RP',
  },
  {
    id: 'diya-story',
    eyebrow: 'Board Topper · Class 12 Science',
    quote:
      '“The teachers never rushed through Physics numericals just to finish the syllabus. Because our batch had only 13 students, I could raise my hand ten times until a concept clicked.”',
    author: 'Diya Deshmukh',
    role: 'Class 12 Science Student · 95.8% GSEB Boards',
    metricValue: '98 / 100',
    metricLabel: 'in Class 12 Physics Board Exam',
    image: '/images/classroom-mentor.jpg',
    imageAlt: 'Mentor teaching a small classroom batch beside a science diagram',
    avatarInitials: 'DD',
  },
  {
    id: 'kabir-story',
    eyebrow: 'Foundation Growth · Class 6 ICSE',
    quote:
      '“Homework used to turn into an evening battle at home. Within a month at Lilaba, Kabir started packing his own bag and looking forward to his Friday logic worksheets.”',
    author: 'Neha & Vikram Mehta',
    role: 'Parents of Kabir · Class 6 ICSE',
    metricValue: '100% consistent',
    metricLabel: 'homework & weekly quiz streak',
    image: '/images/program-boards.jpg',
    imageAlt: 'Smiling students studying together in a bright sunlit classroom',
    avatarInitials: 'NM',
  },
]

export const PARENT_REVIEWS: ParentReview[] = [
  {
    id: 'r1',
    quote:
      '“The weekly WhatsApp report actually tells me what my daughter mastered and which chapter needs revision—without me chasing teachers before exams.”',
    author: 'Sonal Shah',
    role: 'Parent of Class 9 CBSE student',
    starColor: '#B54624',
  },
  {
    id: 'r2',
    quote:
      '“My son used to freeze during word problems. Now he explains geometry proofs to his younger sister at dinner. Genuinely the warmest teachers in town.”',
    author: 'Manish Parmar',
    role: 'Parent of Class 7 & Class 4 students',
    starColor: '#4E67EB',
  },
  {
    id: 'r3',
    quote:
      '“Small batch sizes make all the difference. Teachers immediately notice if a child looks confused instead of waiting until final exam results.”',
    author: 'Meera Kulkarni',
    role: 'Parent of Class 10 student',
    starColor: '#B54624',
  },
  {
    id: 'r4',
    quote:
      '“We tried big branded coaching earlier, where my son just sat in the last bench. At Lilaba, he scored 94 in Accountancy and actually enjoyed going to class.”',
    author: 'Pranav Joshi',
    role: 'Parent of Class 12 Commerce student',
    starColor: '#4E67EB',
  },
  {
    id: 'r5',
    quote:
      '“Phone-free rooms, printed chapter notes, and Saturday remedial clinics before unit tests—worth every rupee for the peace of mind it gives working parents.”',
    author: 'Anjali Trivedi',
    role: 'Parent of Class 8 ICSE student',
    starColor: '#176646',
  },
  {
    id: 'r6',
    quote:
      '“Our very first counselling visit won us over. My daughter met the Maths teacher, understood fractions with paper strips, and asked to join the same evening.”',
    author: 'Ketan Solanki',
    role: 'Parent of Class 5 student',
    starColor: '#4E67EB',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'grades',
    question: 'Which grades and school boards does Lilaba Education teach?',
    answer:
      'We run dedicated, separate batches for Classes 1 to 12 across CBSE, GSEB (English Medium), and ICSE (Std 1–8). Every batch follows its own board textbook and school exam calendar so students never get mixed syllabi.',
  },
  {
    id: 'batch-size',
    question: 'How many students sit in one batch?',
    answer:
      'We strictly cap primary batches at 12 students and middle/board batches at 15 students. Once a batch fills up, we open a new time slot rather than adding extra benches—guaranteeing eye contact and daily notebook checks for every child.',
  },
  {
    id: 'enquiry',
    question: 'How do I enquire about batch timings, syllabus, and admissions?',
    answer:
      'Submit the quick enquiry form on this page or call our desk directly. Our academic coordinator calls back within 2 hours to share matching batch slots, fee options, and schedule an in-person centre visit with the subject mentor.',
  },
  {
    id: 'behind',
    question: 'What if my child has weak basics or misses classes due to illness?',
    answer:
      'Every Saturday afternoon we hold dedicated bridge & catch-up clinics at no extra charge. If a student misses a topic or struggles with earlier-grade basics like fractions or algebra, a mentor walks them through it personally.',
  },
  {
    id: 'reports',
    question: 'How will parents stay updated on tests and attendance?',
    answer:
      'Attendance alerts are shared daily if a student is absent, and every Sunday evening parents receive a concise weekly summary covering chapters taught, weekly test scores, and upcoming school exam prep.',
  },
  {
    id: 'fees',
    question: 'Are fees paid monthly or annually, and are sibling discounts available?',
    answer:
      'We offer transparent monthly, quarterly, and annual payment plans with zero hidden study-material charges. Families enrolling two or more siblings receive a 15% fee concession automatically.',
  },
]

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    label: 'Students mentored',
    to: 1200,
    suffix: '+',
    note: 'Across Classes 1 to 12 in Ahmedabad',
  },
  {
    label: 'Highest board score',
    to: 96.4,
    decimals: 1,
    suffix: '%',
    note: 'CBSE & GSEB Class 10–12 aggregate',
  },
  {
    label: 'Maximum batch cap',
    to: 15,
    suffix: '',
    note: 'Strict seating limit per classroom',
  },
  {
    label: 'Teaching legacy',
    to: 14,
    suffix: '+ yrs',
    note: 'Consistent subject-specialist faculty',
  },
]

export const TOPPER_HIGHLIGHTS: TopperHighlight[] = [
  {
    name: 'Aarav Patel',
    score: '96.4%',
    detail: 'Class 10 CBSE · 99 in Maths',
    badgeBg: '#E4F3EB',
    badgeText: '#14553A',
  },
  {
    name: 'Diya Deshmukh',
    score: '98 / 100',
    detail: 'Class 12 GSEB Physics',
    badgeBg: '#FDECE4',
    badgeText: '#9B3A1B',
  },
  {
    name: 'Rohan Shah',
    score: '95.2%',
    detail: 'Class 12 CBSE Commerce',
    badgeBg: '#E6F0FE',
    badgeText: '#214BB8',
  },
  {
    name: 'Kavya Mehta',
    score: '97 / 100',
    detail: 'Class 10 CBSE Science',
    badgeBg: '#EFE9FD',
    badgeText: '#5833B0',
  },
  {
    name: 'Pratham Joshi',
    score: '94 / 100',
    detail: 'Class 12 Accountancy',
    badgeBg: '#E4F3EB',
    badgeText: '#14553A',
  },
  {
    name: 'Ananya Trivedi',
    score: 'Gold Medal',
    detail: 'SOF National Science Olympiad',
    badgeBg: '#FDF3D7',
    badgeText: '#7A5404',
  },
]

export const BATCH_SCHEDULES: BatchScheduleTrack[] = [
  {
    id: 'primary',
    tabLabel: 'Std 1–5',
    gradePreset: 'Std 1–5',
    title: 'Foundation Explorers Batch',
    boardsLabel: 'CBSE · GSEB · ICSE',
    monthlyFee: 2200,
    annualMonthlyFee: 1950,
    batchCap: 'Max 12 students',
    mentorRatio: '1:12 mentor attention',
    weeklySchedule: [
      { days: 'Mon & Wed', focus: 'Mental Maths, tables & visual arithmetic' },
      { days: 'Tue & Thu', focus: 'English grammar, reading fluency & EVS' },
      { days: 'Friday', focus: 'Guided school homework & logic games' },
      { days: 'Saturday', focus: 'Fun revision quiz & neat handwriting lab' },
    ],
    slots: [
      { label: 'Afternoon Batch A', time: '3:30 PM – 5:00 PM', seatsLeft: 3 },
      { label: 'Evening Batch B', time: '5:15 PM – 6:45 PM', seatsLeft: 5 },
    ],
    included: [
      'Printed colourful concept worksheets',
      'Daily school diary & homework check',
      'Monthly parent notebook review',
    ],
  },
  {
    id: 'middle',
    tabLabel: 'Std 6–8',
    gradePreset: 'Std 6–8',
    title: 'Middle School Mastery Batch',
    boardsLabel: 'CBSE · GSEB · ICSE',
    monthlyFee: 2800,
    annualMonthlyFee: 2450,
    batchCap: 'Max 14 students',
    mentorRatio: '1:14 subject mentors',
    weeklySchedule: [
      { days: 'Mon, Wed & Fri', focus: 'Core Mathematics — Algebra & Geometry' },
      { days: 'Tue & Thu', focus: 'Physics, Chemistry & Biology diagrams' },
      { days: 'Friday Lab', focus: 'Live one-on-one doubt clearing desk' },
      { days: 'Saturday', focus: 'Bi-weekly 40-mark chapter test + review' },
    ],
    slots: [
      { label: 'Afternoon Batch A', time: '3:30 PM – 5:30 PM', seatsLeft: 4 },
      { label: 'Evening Batch B', time: '5:30 PM – 7:30 PM', seatsLeft: 2 },
    ],
    included: [
      'NCERT & board chapter summary notes',
      'Sunday WhatsApp parent progress summary',
      'Free Saturday catch-up bridge sessions',
    ],
  },
  {
    id: 'boards',
    tabLabel: 'Std 9–10',
    gradePreset: 'Std 9–10',
    title: 'Board Excellence Topper Batch',
    boardsLabel: 'Separate CBSE & GSEB Batches',
    monthlyFee: 3600,
    annualMonthlyFee: 3150,
    batchCap: 'Max 15 students',
    mentorRatio: 'Senior board examiners',
    weeklySchedule: [
      { days: 'Mon – Thu', focus: 'Maths & Science deep concept + step marking' },
      { days: 'Friday', focus: 'English grammar, Social Science & map drills' },
      { days: 'Saturday', focus: 'Timed board-pattern paper + error notebook' },
      { days: 'Nov – Feb', focus: '3 full-syllabus prelim rounds & viva review' },
    ],
    slots: [
      { label: 'Morning Batch A', time: '7:30 AM – 10:00 AM', seatsLeft: 3 },
      { label: 'Afternoon Batch B', time: '3:30 PM – 6:00 PM', seatsLeft: 2 },
      { label: 'Evening Batch C', time: '5:30 PM – 8:00 PM', seatsLeft: 4 },
    ],
    included: [
      '10-year solved board question bank',
      'Personalised error-tracking notebook',
      'Weekly checked answer-sheet feedback',
    ],
  },
  {
    id: 'senior',
    tabLabel: 'Std 11–12',
    gradePreset: 'Std 11–12',
    title: 'Science & Commerce Studio',
    boardsLabel: 'PCM / PCB · Accounts & Economics',
    monthlyFee: 4500,
    annualMonthlyFee: 3950,
    batchCap: 'Max 15 students',
    mentorRatio: '10+ yr specialist faculty',
    weeklySchedule: [
      { days: 'Mon – Thu', focus: 'Physics / Chem / Maths or Accounts / Stats' },
      { days: 'Friday', focus: 'Numerical problem-solving & case studies' },
      { days: 'Saturday', focus: 'GUJCET / JEE / Board MCQ + descriptive test' },
      { days: 'Sunday (Optional)', focus: 'Open mentoring & revision library hours' },
    ],
    slots: [
      { label: 'Morning Science', time: '7:30 AM – 10:30 AM', seatsLeft: 3 },
      { label: 'Evening Science', time: '5:00 PM – 8:00 PM', seatsLeft: 2 },
      { label: 'Evening Commerce', time: '5:00 PM – 7:30 PM', seatsLeft: 5 },
    ],
    included: [
      'Formula handbooks & assertion-reason modules',
      'Chapter-wise board + entrance test series',
      'Direct mentor doubt access before exams',
    ],
  },
]

export const FOOTER_COLUMNS = {
  programs: [
    { label: 'Foundation (Std 1–5)', href: '#programs' },
    { label: 'Middle School (Std 6–8)', href: '#programs' },
    { label: 'Board Excellence (Std 9–10)', href: '#programs' },
    { label: 'Science & Commerce (11–12)', href: '#programs' },
    { label: 'Calm & Focus Lab', href: '#programs' },
  ],
  institute: [
    { label: 'Our teaching method', href: '#why-lilaba' },
    { label: 'How batches work', href: '#how-it-works' },
    { label: 'Topper stories', href: '#stories' },
    { label: 'Parent reviews', href: '#reviews' },
    { label: 'Book a centre visit', href: '#enroll' },
  ],
  support: [
    { label: 'Common questions', href: '#faq' },
    { label: 'Batch timings', href: '#programs' },
    { label: 'Sibling concession', href: '#faq' },
    { label: SITE_META.phone, href: `tel:${SITE_META.phone.replace(/\s+/g, '')}` },
    { label: SITE_META.email, href: `mailto:${SITE_META.email}` },
  ],
}
