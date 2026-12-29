export interface ProgramItem {
  id: string
  categoryGroup: 'Academics' | 'Campus & Growth'
  dotColor: string
  title: string
  subtitleTag: string
  summary: string
  image: string
  imageAlt: string
  featured?: boolean
  badgeLabel: string
  schedule: string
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

export interface WelcomeKitItem {
  id: 'diary' | 'file' | 'bag' | 'app' | 'badge'
  title: string
  description: string
  tag: string
}

export interface StudentAppFeature {
  title: string
  detail: string
  sampleMetric: string
}

export interface BatchSlotInfo {
  id: string
  name: string
  time: string
  studentsPerBatch: string
  details: string
  note: string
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
  prefix?: string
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
  motto: 'A Step Towards Perfection',
  mentorName: 'Devendrabhai Suthar',
  tagline:
    'A warm, family-like Std 1–10 tuition centre in Yogi Chowk, Surat led by Devendrabhai Suthar Sir — teaching from the very basics with AC classrooms, science lab, library, Sunday tests, and our digital parent app.',
  locationShort: 'Yogi Chowk, Surat',
  address: 'Lilaba Education, Yogi Chowk, Surat, Gujarat — 395010',
  mapsUrl: 'https://maps.app.goo.gl/CLqDb6xnZaZLKt8e8?g_st=awb',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=21.201063,72.877569&z=16&output=embed',
  phone: '+91 99255 09687',
  whatsappNumber: '919925509687',
  email: 'princestout111@gmail.com',
  timings: 'Mon – Sat · 4:00 PM – 8:00 PM | Sunday: Weekly Test',
  batchTimingShort: '4:00 PM – 6:00 PM & 6:00 PM – 8:00 PM',
  familiesCount: 'Std 1–10 families · Yogi Chowk, Surat',
  ratingScore: '4.9',
  reviewsCount: 'parent reviews',
}

export const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Why Lilaba', href: '#why-lilaba' },
  { label: 'Batches & App', href: '#batch-schedule' },
  { label: 'Stories', href: '#stories' },
  { label: 'FAQ', href: '#faq' },
]

export const HERO_PILLARS: PillarItem[] = [
  {
    id: 'clarity',
    title: 'Taught From Basics',
    subtitle: '(Zero worry even if a student is weak)',
  },
  {
    id: 'attention',
    title: '~10 Students / Batch',
    subtitle: '(4:00–6:00 PM & 6:00–8:00 PM slots)',
  },
  {
    id: 'confidence',
    title: 'Student Tracking App',
    subtitle: '(Live attendance & Sunday test marks)',
  },
]

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'foundation',
    categoryGroup: 'Academics',
    dotColor: '#A84321',
    title: 'Basics & Primary Years',
    subtitleTag: 'Std 1 to 5 · Zero-fear fundamentals',
    summary:
      'We start patiently from the very basics — reading, tables, neat writing, daily homework diary habits, and gentle one-on-one support so no young learner falls behind.',
    image: '/images/program-foundation.webp',
    imageAlt: 'Two smiling primary school students with backpacks holding illustrated books',
    featured: true,
    badgeLabel: '~10 per batch',
    schedule: 'Mon–Sat · 4–6 PM or 6–8 PM + Sunday Test',
    subjects: ['Basic Maths & Tables', 'Reading & English Grammar', 'EVS & General Awareness', 'Daily Homework Diary'],
    highlights: [
      'Patient start from scratch for students who struggle with basics',
      'Friendly family-like interaction with Sir — never strict or scary',
      'Homework diary, study file & student bag included after admission',
    ],
  },
  {
    id: 'middle-lab',
    categoryGroup: 'Academics',
    dotColor: '#2B56C5',
    title: 'Middle School & Science Lab',
    subtitleTag: 'Std 6 to 8 · Concept clarity + practical lab',
    summary:
      'Strong fundamentals in Maths, Science, and languages brought alive inside our in-house science lab — helping students actually see and enjoy what they study.',
    image: '/images/program-middle.webp',
    imageAlt: 'Curious student exploring colorful geometric math blocks',
    featured: true,
    badgeLabel: 'In-house lab',
    schedule: 'Mon–Sat · 4–6 PM or 6–8 PM + Sunday Test',
    subjects: ['Mathematics from Basics', 'Practical Science Lab', 'English & Social Studies', 'Weekly Sunday Tests'],
    highlights: [
      'Weak topics rebuilt calmly from lower-grade basics before moving ahead',
      'Hands-on demonstrations in our in-house science lab & library reading',
      'Live attendance & Sunday test score updates on our parent app',
    ],
  },
  {
    id: 'board-competitions',
    categoryGroup: 'Academics',
    dotColor: '#C45B2C',
    title: 'Std 9–10 & Competition Prep',
    subtitleTag: 'Std 9 & 10 · School exams, boards & competitions',
    summary:
      'Focused board preparation for Classes 9 & 10 alongside coaching for Olympiads, scholarship exams, quizzes, and inter-school academic competitions.',
    image: '/images/program-boards.webp',
    imageAlt: 'Focused Indian school students studying together around a sunlit classroom table',
    badgeLabel: 'Sunday tests',
    schedule: 'Mon–Sat · 4–6 PM or 6–8 PM + Sunday Test',
    subjects: ['Std 9–10 Maths & Science', 'Board Answer Writing', 'Olympiads & Scholarship Exams', 'Quiz & Competition Prep'],
    highlights: [
      'Dedicated Sunday test papers every single week for exam stamina',
      'Preparation for multiple competitive exams & academic competitions',
      'Special topper shirt badges to celebrate consistent hard work',
    ],
  },
  {
    id: 'campus-facilities',
    categoryGroup: 'Campus & Growth',
    dotColor: '#176646',
    title: 'AC Classrooms, Lab & Library',
    subtitleTag: 'Modern, comfortable campus environment',
    summary:
      'Cool air-conditioned classrooms, our own student reading library, and a practical science lab — built to feel welcoming, bright, and genuinely inspiring.',
    image: '/images/campus-lab-library.webp',
    imageAlt: 'Curious students exploring a microscope and science lab corner beside wooden library bookshelves',
    badgeLabel: 'AC + Library',
    schedule: 'Accessible to every enrolled Std 1–10 student',
    subjects: ['Air-Conditioned Classrooms', 'In-House Student Library', 'Practical Science Lab', 'Calm Small-Batch Seating'],
    highlights: [
      'Comfortable AC classrooms so evening study feels fresh and focused',
      'Curated library with storybooks, science guides & competition books',
      'Safe hands-on science lab equipment to turn theory into curiosity',
    ],
  },
  {
    id: 'celebrations-badges',
    categoryGroup: 'Campus & Growth',
    dotColor: '#B88116',
    title: 'Celebrations, Sports Day & Badges',
    subtitleTag: 'Family atmosphere & student recognition',
    summary:
      'From Christmas and Sports Day to festive celebrations and proud topper shirt badges — students grow happily in a healthy environment where teacher and kids feel like family.',
    image: '/images/program-olympiad.webp',
    imageAlt: 'Happy student smiling warmly in a sunlit Lilaba Education study space',
    badgeLabel: 'Shirt badges',
    schedule: 'Year-round cultural days, sports day & Sunday awards',
    subjects: ['Christmas & Festival Days', 'Annual Sports Day', 'Topper Shirt Badges', 'Team Competitions & Games'],
    highlights: [
      'Special appreciation shirt badges pinned proudly on Sunday test toppers',
      'Christmas, Sports Day & all major celebrations keep learning joyful',
      'Zero fear or harsh strictness — warm family bond with Sir',
    ],
  },
]

export const SHOWCASE_FEATURES: ShowcaseFeature[] = [
  {
    id: 'adaptive',
    title: 'Weak basics? We start from scratch',
    description:
      'Even if a student feels weak or behind in school, we patiently teach right from the fundamentals until concepts click with zero judgement.',
  },
  {
    id: 'mentors',
    title: 'Devendrabhai Suthar Sir, family bond',
    description:
      'Led personally by Devendrabhai Suthar Sir. No strict coaching fear — students speak freely, laugh, and learn like a close-knit family.',
  },
  {
    id: 'focused',
    title: 'AC rooms, Science Lab & Library',
    description:
      'Comfortable air-conditioned classrooms with ~10 students per batch, backed by our own student reading library and hands-on science lab.',
  },
  {
    id: 'reports',
    title: 'Digital Student Management App',
    description:
      'Our dedicated app connects parents directly — tracking daily attendance, Sunday test scores, homework progress, and topper milestones in real time.',
  },
]

export const BATCH_SLOTS: BatchSlotInfo[] = [
  {
    id: 'batch-1',
    name: 'Afternoon Batch · Slot 1',
    time: '4:00 PM – 6:00 PM',
    studentsPerBatch: '~10 students',
    details: 'Mixed Std 1–10 mentored batch · Mon to Sat classes + Sunday Test',
    note: 'Ideal right after afternoon school hours',
  },
  {
    id: 'batch-2',
    name: 'Evening Batch · Slot 2',
    time: '6:00 PM – 8:00 PM',
    studentsPerBatch: '~10 students',
    details: 'Mixed Std 1–10 mentored batch · Mon to Sat classes + Sunday Test',
    note: 'Ideal for evening routine & upper standards',
  },
]

export const WEEKLY_RHYTHM = [
  { days: 'Monday – Thursday', focus: 'Core subject concepts from basics + personal notebook work' },
  { days: 'Friday', focus: 'Science lab experiments, library reading & competition prep' },
  { days: 'Saturday', focus: 'Full chapter revision, doubt solving & diary check' },
  { days: 'Sunday', focus: 'Dedicated weekly test day + topper shirt badge awards' },
]

export const WELCOME_KIT_ITEMS: WelcomeKitItem[] = [
  {
    id: 'diary',
    title: 'Homework & Progress Diary',
    description: 'Daily homework log, revision targets, and teacher-parent notes kept organized in one place.',
    tag: 'Included',
  },
  {
    id: 'file',
    title: 'Personal Study File',
    description: 'Dedicated Lilaba file to store neatly checked worksheets, Sunday test papers, and chapter notes.',
    tag: 'Included',
  },
  {
    id: 'bag',
    title: 'Lilaba Student Bag',
    description: 'Sturdy, proud everyday tuition bag given to every student right after admission.',
    tag: 'Included',
  },
  {
    id: 'app',
    title: 'Student Management App Login',
    description: 'Direct parent access to our digital platform tracking live attendance, test marks, and performance.',
    tag: 'Digital Platform',
  },
  {
    id: 'badge',
    title: 'Topper Shirt Badges',
    description: 'Special appreciation shirt badges awarded to Sunday test stars, improvers, and competition winners.',
    tag: 'Appreciation',
  },
]

export const STUDENT_APP_FEATURES: StudentAppFeature[] = [
  {
    title: 'Daily Attendance Alerts',
    detail: 'Know the moment your child checks into their 4–6 PM or 6–8 PM batch — total peace of mind for parents.',
    sampleMetric: '98% Present',
  },
  {
    title: 'Sunday Test Performance',
    detail: 'View every weekly Sunday test score, subject-wise trend, and growth from basics right on your phone.',
    sampleMetric: 'Weekly Growth',
  },
  {
    title: 'Homework & Diary Sync',
    detail: 'Stay aligned with daily homework assignments, competition dates, and upcoming celebration days.',
    sampleMetric: 'Synced Daily',
  },
  {
    title: 'Topper Badge & Milestone Log',
    detail: 'Celebrate every shirt badge, quiz win, and improvement milestone together as a family.',
    sampleMetric: 'Badge Earned',
  },
]

export const ROUTINE_STEPS: RoutineStep[] = [
  {
    number: '01',
    title: 'Meet Devendrabhai Sir & check basics',
    description:
      'Visit our Yogi Chowk, Surat AC classroom, meet Devendrabhai Suthar Sir in person, and talk openly about your child’s current basics and comfort.',
    badgeBg: '#FDECE4',
    badgeText: '#9B3A1B',
  },
  {
    number: '02',
    title: 'Pick 4–6 PM or 6–8 PM',
    description:
      'Choose whichever of our two ~10-student mixed batches (Std 1–10) fits your child’s school routine best.',
    badgeBg: '#E6F0FE',
    badgeText: '#2A5BD7',
  },
  {
    number: '03',
    title: 'Get your Welcome Kit & App',
    description:
      'Every admitted student receives their student bag, study file, homework diary, and parent Student Management App access.',
    badgeBg: '#EFE9FD',
    badgeText: '#6A44C4',
  },
  {
    number: '04',
    title: 'Mon–Sat study + Sunday test',
    description:
      'Learn warmly from basics Monday to Saturday, test steadily every Sunday, earn topper shirt badges, and enjoy festivals & Sports Day.',
    badgeBg: '#E4F3EB',
    badgeText: '#176646',
  },
]

export const FEATURED_STORIES: FeaturedStory[] = [
  {
    id: 'aarav-story',
    eyebrow: 'Parent Story · Std 10 Student',
    quote:
      '“Aarav joined with shaky Maths basics and was terrified of school tests. Devendrabhai Sir never scolded him — he started right from scratch like family. Now Aarav wears his Sunday topper shirt badge proudly and checks his own progress on the parent app.”',
    author: 'Priya & Rajesh Patel',
    role: 'Parents of Aarav · Std 10 (6:00–8:00 PM Batch)',
    metricValue: 'From Basics',
    metricLabel: 'to Sunday test topper badge winner',
    image: '/images/family-story.webp',
    imageAlt: 'Proud parents reviewing a neat math notebook with their smiling teenage son at home',
    avatarInitials: 'RP',
  },
  {
    id: 'diya-story',
    eyebrow: 'Campus Life · Std 7 Student',
    quote:
      '“Because there are only about 10 kids in our 4 to 6 batch, Sir sits right beside us whenever we get stuck. Doing real experiments in the science lab and celebrating Christmas and Sports Day together makes it feel like a second home.”',
    author: 'Meera & Ketan Shah',
    role: 'Parents of Diya · Std 7 (4:00–6:00 PM Batch)',
    metricValue: '~10 Kids',
    metricLabel: 'family-like small batch attention',
    image: '/images/classroom-mentor.webp',
    imageAlt: 'Friendly Indian male mentor teaching a small mixed group of smiling students in an AC classroom',
    avatarInitials: 'MS',
  },
  {
    id: 'kabir-story',
    eyebrow: 'Parent App · Std 5 Student',
    quote:
      '“From day one Kabir loved his Lilaba bag, homework diary, and file. As working parents, seeing his daily attendance and Sunday test scores right inside the Student Management App keeps us completely worry-free.”',
    author: 'Neha & Vikram Mehta',
    role: 'Parents of Kabir · Std 5',
    metricValue: 'Live App',
    metricLabel: 'daily attendance & Sunday test tracking',
    image: '/images/program-foundation.webp',
    imageAlt: 'Two smiling Lilaba Education primary students proudly holding their school books and bags',
    avatarInitials: 'NM',
  },
]

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    label: 'Students per batch',
    to: 10,
    prefix: '~',
    suffix: '',
    note: 'Small mixed Std 1–10 personal mentoring',
  },
  {
    label: 'Standards mentored',
    to: 10,
    prefix: '1–',
    suffix: 'th',
    note: 'Taught patiently right from the basics',
  },
  {
    label: 'Days a week rhythm',
    to: 6,
    suffix: '+1',
    note: 'Mon–Sat classes & Sunday test day',
  },
  {
    label: 'Parent app visibility',
    to: 100,
    suffix: '%',
    note: 'Live attendance & performance tracking',
  },
]

export const TOPPER_HIGHLIGHTS: TopperHighlight[] = [
  {
    name: 'Sunday Test Topper',
    score: 'Shirt Badge',
    detail: 'Awarded weekly for top scores & growth',
    badgeBg: '#FDF3D7',
    badgeText: '#7A5404',
  },
  {
    name: 'Aarav Patel · Std 10',
    score: '96% Maths',
    detail: 'Rebuilt fundamentals from scratch',
    badgeBg: '#E4F3EB',
    badgeText: '#14553A',
  },
  {
    name: 'Science Lab Club',
    score: 'Hands-On',
    detail: 'Practical experiments for Std 5–10',
    badgeBg: '#E6F0FE',
    badgeText: '#214BB8',
  },
  {
    name: 'Kavya Mehta · Std 8',
    score: 'Olympiad Star',
    detail: 'District Science & Quiz competition',
    badgeBg: '#EFE9FD',
    badgeText: '#5833B0',
  },
  {
    name: 'Christmas & Sports Day',
    score: 'All Celebrations',
    detail: 'Joyful family culture all year round',
    badgeBg: '#FDECE4',
    badgeText: '#9B3A1B',
  },
  {
    name: 'Admission Welcome Kit',
    score: 'Bag + Diary + App',
    detail: 'Diary, file, bag & digital app access',
    badgeBg: '#E4F3EB',
    badgeText: '#14553A',
  },
]

export const PARENT_REVIEWS: ParentReview[] = [
  {
    id: 'r1',
    quote:
      '“My son was quite weak in English and Maths basics before joining. Sir never rushed or scolded him—within months he started solving sums on his own.”',
    author: 'Sonal Shah',
    role: 'Parent of Std 6 student · 4–6 PM Batch',
    starColor: '#B54624',
  },
  {
    id: 'r2',
    quote:
      '“The digital Student Management App is brilliant. I check my daughter’s attendance and every Sunday test score directly on my phone without chasing anyone.”',
    author: 'Manish Parmar',
    role: 'Parent of Std 8 & Std 4 students',
    starColor: '#4E67EB',
  },
  {
    id: 'r3',
    quote:
      '“It genuinely feels like a family, not a strict factory. My son was thrilled to receive his Lilaba bag, diary, and file—and he works extra hard to win the topper shirt badge!”',
    author: 'Meera Kulkarni',
    role: 'Parent of Std 9 student · 6–8 PM Batch',
    starColor: '#B54624',
  },
  {
    id: 'r4',
    quote:
      '“Having an AC classroom, real science lab, and reading library in a 10-student tuition batch is rare. Kids actually enjoy staying for the full two hours.”',
    author: 'Pranav Joshi',
    role: 'Parent of Std 7 student',
    starColor: '#4E67EB',
  },
  {
    id: 'r5',
    quote:
      '“From Sports Day to Christmas celebrations, Lilaba builds confidence alongside marks. Sunday tests removed my daughter’s exam fear completely before Std 10.”',
    author: 'Anjali Trivedi',
    role: 'Parent of Std 10 student',
    starColor: '#176646',
  },
  {
    id: 'r6',
    quote:
      '“Our child also participated in his first inter-school science quiz thanks to Sir’s competition prep. Warm mentor, clear discipline, and total parent transparency.”',
    author: 'Ketan Solanki',
    role: 'Parent of Std 5 student · 4–6 PM Batch',
    starColor: '#4E67EB',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'grades-batch',
    question: 'Which classes are taught and how do the mixed batches work?',
    answer:
      'We mentor students from 1st Standard to 10th Standard in small mixed batches of around 10 students each. Because every batch stays small, Sir guides each student individually according to their class syllabus and personal pace.',
  },
  {
    id: 'timings-sunday',
    question: 'What are the batch timings and weekly schedule?',
    answer:
      'Classes run Monday to Saturday in two convenient slots: 4:00 PM – 6:00 PM and 6:00 PM – 8:00 PM. Every Sunday is dedicated to weekly tests so students revise consistently and never feel last-minute exam pressure.',
  },
  {
    id: 'weak-students',
    question: 'My child is weak in basics—will they be able to keep up?',
    answer:
      'Absolutely. Teaching from the very basics is our biggest strength. We never rush weak students or create a strict, fearful classroom—Sir patiently rebuilds foundational concepts step by step in a healthy, family-like environment.',
  },
  {
    id: 'welcome-kit',
    question: 'What does my child receive after taking admission?',
    answer:
      'Right after admission, students receive a complete welcome kit: a Lilaba homework diary, personal study file, student bag, login access to our digital Student Management App, and eligibility for special topper shirt badges on Sunday tests.',
  },
  {
    id: 'app-facilities',
    question: 'How does the Student Management App work, and what campus facilities are available?',
    answer:
      'Parents get access to our dedicated Student Management App to track daily attendance, Sunday test scores, and academic performance anytime. On campus, students learn in cool AC classrooms with access to our in-house library and practical science lab, plus Christmas, Sports Day, and competition prep.',
  },
  {
    id: 'annual-fees',
    question: 'How does the fee structure work?',
    answer:
      'Tuition fees at Lilaba Education are structured on an annual basis and cover full Mon–Sat mentoring, Sunday tests, campus lab & library access, the student welcome kit, and our parent tracking app. Please submit an enquiry or visit our centre for complete annual admission details.',
  },
]

export const FOOTER_COLUMNS = {
  programs: [
    { label: 'Basics & Primary (Std 1–5)', href: '#programs' },
    { label: 'Middle School & Science Lab (6–8)', href: '#programs' },
    { label: 'Std 9–10 & Competitions', href: '#programs' },
    { label: 'AC Classrooms & Library', href: '#programs' },
    { label: 'Celebrations & Shirt Badges', href: '#programs' },
  ],
  institute: [
    { label: 'Why Lilaba Education', href: '#why-lilaba' },
    { label: 'Batch Timings (4–6 & 6–8 PM)', href: '#batch-schedule' },
    { label: 'Admission Welcome Kit', href: '#batch-schedule' },
    { label: 'Student Management App', href: '#batch-schedule' },
    { label: 'Parent Stories & Reviews', href: '#stories' },
  ],
  support: [
    { label: 'Common Questions', href: '#faq' },
    { label: 'Annual Admission Enquiry', href: '#enroll' },
    { label: 'Sunday Weekly Tests', href: '#how-it-works' },
    { label: SITE_META.phone, href: `tel:${SITE_META.phone.replace(/\s+/g, '')}` },
    { label: SITE_META.email, href: `mailto:${SITE_META.email}` },
  ],
}
