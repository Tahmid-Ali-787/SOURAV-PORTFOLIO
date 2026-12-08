/**
 * All site copy lives here so the portfolio can be updated without
 * touching layout or animation code.
 *
 * Project links are intentionally `null` until public URLs exist.
 * Replace a `null` with a URL and the corresponding button becomes active.
 */

export type NavItem = {
  id: string;
  label: string;
};

export type SkillGroup = {
  id: string;
  index: string;
  label: string;
  items: string[];
  state: string;
  note?: string;
};

export type Project = {
  id: string;
  number: string;
  name: string;
  kicker: string;
  category: string;
  description: string;
  problem: string;
  role: string;
  technologies: string[];
  features: string[];
  status: string;
  statusTone: "complete" | "planned";
  outcome?: string;
  links: {
    source: string | null;
    demo: string | null;
  };
  art: "sinwar" | "interview" | "healthtrack";
};

export const site = {
  name: "Sarwar Ahmed Sourav",
  shortName: "Sarwar",
  role: "CSE Undergraduate Student | Aspiring Web Developer",
  location: "Habiganj, Bangladesh",
  email: "Sawarahmed042@gmail.com",
  availability:
    "Open to Learning Opportunities, Collaborations, and Student Projects",
  replyTime: "Within 24–48 hours",
  year: 2026,
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export const footerNav: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/** Add verified profile URLs here when they exist. */
export const socialLinks: { label: string; href: string }[] = [];

export const hero = {
  eyebrow: "CSE Undergraduate / Aspiring Web Developer",
  headline: {
    pre: "Building",
    accentOne: "Ideas.",
    middle: "Engineering",
    accentTwo: "Digital Experiences.",
  },
  intro: {
    lead: "I'm Sarwar Ahmed Sourav,",
    rest: " a Computer Science and Engineering student passionate about technology, creativity, and building meaningful digital experiences.",
  },
  availability: "Open to learning opportunities & collaborations",
  identity: [
    { label: "Location", value: "Habiganj, Bangladesh" },
    { label: "Discipline", value: "Computer Science & Engineering" },
    { label: "Status", value: "Third Year" },
    { label: "Focus", value: "Web Development" },
  ],
  scrollLabel: "Scroll to examine",
  sheetLabel: "Portfolio / Volume 01",
  editionLabel: "MMXXVI",
};

export const marqueeItems = [
  "Open to collaboration",
  "CSE undergraduate",
  "Web development",
  "Building digital experiences",
  "Habiganj · Bangladesh",
  "Always learning",
];

export const about = {
  eyebrow: "Dossier",
  lead: "I am a third-year Computer Science and Engineering student at Metropolitan University, Bangladesh. I completed my Higher Secondary Certificate (HSC) from BAF Shaheen College, Shamshernagar.",
  body: "I enjoy exploring technology, programming, and creative ways to solve everyday problems.",
  pullQuote:
    "Good software development requires more than writing code. It requires creativity, logical thinking, patience, and the ability to transform ideas into practical solutions.",
  interests: [
    "Sports",
    "Reading Books",
    "Drawing",
    "Web Development",
    "Artificial Intelligence",
    "Programming",
    "Creative Thinking",
  ],
  goals: [
    {
      index: "01",
      horizon: "Short term",
      text: "Improve my programming and web development skills, gain practical experience, and build responsive, user-friendly websites.",
    },
    {
      index: "02",
      horizon: "Long term",
      text: "Become a skilled software developer and contribute to innovative technology projects that solve real-world problems.",
    },
  ],
  details: [
    { label: "Name", value: "Sarwar Ahmed Sourav" },
    { label: "Base", value: "Habiganj, Bangladesh" },
    { label: "Discipline", value: "Computer Science & Engineering" },
    { label: "Standing", value: "Third year undergraduate" },
    { label: "Focus", value: "Web development" },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    index: "01",
    label: "Programming Languages",
    items: ["C++", "JavaScript"],
    state: "Active practice",
  },
  {
    id: "frontend",
    index: "02",
    label: "Frontend Development",
    items: ["HTML5", "CSS3", "JavaScript"],
    state: "Active practice",
  },
  {
    id: "backend",
    index: "03",
    label: "Backend Development",
    items: [],
    state: "Currently learning",
    note: "Backend fundamentals are in progress. No frameworks are claimed yet.",
  },
  {
    id: "tools",
    index: "04",
    label: "Development Tools",
    items: ["Visual Studio Code"],
    state: "Working toolkit",
  },
  {
    id: "soft-skills",
    index: "05",
    label: "Soft Skills",
    items: [
      "Communication",
      "Creativity",
      "Problem-Solving",
      "Teamwork",
      "Adaptability",
      "Time Management",
    ],
    state: "Practised",
  },
];

export const projects: Project[] = [
  {
    id: "sinwar",
    number: "01",
    name: "Sinwar",
    kicker: "Fashion & E-Commerce Website",
    category: "E-commerce / Frontend",
    description:
      "A modern clothing brand website designed to provide an attractive and user-friendly online shopping experience.",
    problem:
      "Helps clothing brands establish an online presence and allows customers to explore products conveniently.",
    role: "Student Developer and Frontend Designer",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Modern and responsive homepage.",
      "Clothing product showcase.",
      "User registration and login interface.",
      "User-friendly shopping interface.",
    ],
    status: "Completed build",
    statusTone: "complete",
    outcome:
      "Practical experience in frontend development, website structure, and e-commerce interface design.",
    links: {
      source: null,
      demo: null,
    },
    art: "sinwar",
  },
  {
    id: "ai-interview-assistant",
    number: "02",
    name: "AI Interview Assistant",
    kicker: "Smart Interview Preparation Platform",
    category: "AI / Education",
    description:
      "An AI-powered interview preparation platform designed to help students and job seekers practise interviews and improve their confidence.",
    problem:
      "Helps users prepare for interviews through interactive practice questions and personalized feedback.",
    role: "Student Developer and Project Designer",
    technologies: ["HTML", "CSS", "JavaScript", "AI API Integration"],
    features: [
      "AI-generated interview questions.",
      "Interactive mock interview sessions.",
      "Feedback on user responses.",
      "Interview preparation based on topics and job roles.",
    ],
    status: "Planned project",
    statusTone: "planned",
    links: {
      source: null,
      demo: null,
    },
    art: "interview",
  },
  {
    id: "healthtrack",
    number: "03",
    name: "HealthTrack",
    kicker: "Personal Health & Wellness Management Platform",
    category: "Wellness / UI",
    description:
      "A personal wellness platform designed to help users monitor daily health habits and maintain a balanced lifestyle.",
    problem:
      "Makes it easier for users to keep track of everyday wellness activities and develop healthier routines.",
    role: "Student Developer and UI Designer",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Daily water intake tracking.",
      "Physical activity logging.",
      "Sleep habit tracking.",
      "Personal wellness dashboard.",
    ],
    status: "Planned project",
    statusTone: "planned",
    links: {
      source: null,
      demo: null,
    },
    art: "healthtrack",
  },
];

export const education = [
  {
    number: "01",
    institution: "Metropolitan University, Bangladesh",
    credential:
      "Undergraduate Program in Computer Science and Engineering",
    status: "Currently Studying — Third Year",
    archive: "In progress",
    courses: [
      "Programming",
      "Web Development",
      "Artificial Intelligence",
      "Software Development",
    ],
  },
  {
    number: "02",
    institution: "BAF Shaheen College, Shamshernagar",
    credential: "Higher Secondary Certificate (HSC)",
    status: "Completed",
    archive: "2020",
    courses: [],
  },
];

export const experience = {
  statement:
    "I am currently focusing on university studies, programming practice, personal development, and academic projects while preparing for future professional opportunities.",
  focus: [
    "University studies",
    "Programming practice",
    "Personal development",
    "Academic projects",
  ],
  exposure: ["HTML", "CSS", "JavaScript", "C++"],
  note: "No professional employment is listed. Academic and personal work is presented as academic and personal work.",
};

export const certifications = [
  {
    type: "Certification",
    title: "Web Development and Programming",
    issuer: "Independent Learning",
    year: "Ongoing",
    note: "A self-directed learning record — not a third-party issued certificate.",
  },
  {
    type: "Achievement",
    title: "Continuous Learning and Technical Development",
    issuer: "Self-directed",
    year: "Ongoing",
    note: "Developing programming knowledge, technical abilities, and creative problem-solving skills through university education, independent learning, and personal projects.",
  },
];

export const services = [
  "Personal Portfolio Website Development",
  "Responsive Website Design",
  "Landing Page Development",
  "Basic Frontend Development",
  "Website UI Design",
  "Basic Website Customization and Maintenance",
];

export const testimonial = {
  quote:
    "Sarwar is a dedicated and curious learner who shows interest in technology, creativity, and continuous improvement.",
  name: "Sample Testimonial",
  role: "Project Collaborator",
  disclaimer:
    "Placeholder testimonial — sample content, not a verified client endorsement.",
};

export const post = {
  category: "Journal / 001",
  title: "My Journey into Web Development",
  tags: [
    "Web Development",
    "Computer Science",
    "Programming",
    "Artificial Intelligence",
    "Technology",
  ],
  excerpt:
    "Sharing my journey as a Computer Science student, exploring web development, learning new technologies, building projects, and discovering how creativity and programming can solve real-world problems.",
  date: "To Be Added",
  status: "Draft",
};

export const contact = {
  eyebrow: "Contact",
  description:
    "I am always interested in connecting with fellow students, developers, technology enthusiasts, and creative individuals for discussions, knowledge sharing, learning opportunities, and potential collaborations.",
  formNote:
    "This form validates your message locally and prepares an email draft. No data is stored or sent to a server.",
};

export const footer = {
  tagline: "CSE Undergraduate Student | Aspiring Web Developer",
  copyright: "© 2026 Sarwar Ahmed Sourav. All Rights Reserved.",
  credit: "Designed & built with care",
};
