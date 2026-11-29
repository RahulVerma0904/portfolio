/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION & CONTENT DATA
 * ============================================================================
 * Edit this single file to customize your name, links, bio, skills,
 * education, projects, and contact details across the entire website.
 * ============================================================================
 */

export interface SkillItem {
  name: string;
  level: number; // Percentage 0–100 for the animated progress bar
}

export interface SkillGroup {
  id: string;
  category: string;
  iconName: "layout" | "server" | "database" | "wrench" | "cpu";
  description: string;
  skills: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  highlights: string[];
  isCurrent?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  teaser: string;
  tags: string[];
  status: "coming-soon" | "live";
  /** Optional links for when you replace placeholders with real projects */
  githubUrl?: string;
  liveUrl?: string;
}

export const portfolioData = {
  personal: {
    name: "[YOUR FULL NAME]",
    initials: "YN",
    title: "Aspiring Full Stack Developer | B.Tech CSE Final-Year Student",
    greeting: "Hi, I'm",
    typingRoles: [
      "Full Stack Developer Intern",
      "Problem Solver",
      "Lifelong Learner",
    ],
    pitch:
      "Final-year Computer Science & Engineering student at BBD University, Lucknow, building clean, responsive web applications and eager to contribute to a fast-paced engineering team.",
    statusBadge: "Open to Internships",
    location: "Lucknow, Uttar Pradesh, India",
    resumeUrl: "[LINK]", // e.g., "/resume.pdf" placed inside /public/resume.pdf
    profileImage: "", // Optional: place "/profile.jpg" in /public and set path here
    about: {
      paragraphs: [
        "I am a final-year B.Tech Computer Science & Engineering student at Babu Banarasi Das (BBD) University in Lucknow. My curiosity for how websites work turned into a focused passion for full-stack web development—crafting intuitive interfaces on the frontend and reliable APIs on the backend.",
        "While I am at the start of my industry journey, I have built a strong foundation in data structures, databases, and modern JavaScript frameworks. I am actively looking for a Full Stack Developer internship where I can learn from experienced engineers, write clean code, and ship meaningful features.",
      ],
      quickFacts: [
        { label: "Education", value: "B.Tech CSE (BBD University)" },
        { label: "Location", value: "Lucknow, UP, India" },
        { label: "Status", value: "4th Year (Final Year)" },
        { label: "Goal", value: "Full Stack Internship" },
      ],
    },
  },

  contact: {
    email: "[YOUR EMAIL]", // e.g., "yourname@example.com"
    phone: "[YOUR PHONE]", // e.g., "+91 98765 43210"
    location: "Lucknow, Uttar Pradesh, India",
    /**
     * Replace with your Formspree endpoint (e.g. "https://formspree.io/f/yourFormId")
     * or leave empty to use built-in client-side demo submission.
     */
    formspreeEndpoint: "",
    socials: {
      github: "[URL]", // e.g., "https://github.com/yourusername"
      linkedin: "[URL]", // e.g., "https://linkedin.com/in/yourusername"
      twitter: "[URL]", // Optional: e.g., "https://x.com/yourusername" (set to "" to hide)
    },
  },

  navLinks: [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  skillGroups: [
    {
      id: "frontend",
      category: "Frontend",
      iconName: "layout",
      description: "Building responsive, accessible user interfaces",
      skills: [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "JavaScript", level: 82 },
        { name: "React", level: 78 },
        { name: "Tailwind CSS", level: 85 },
      ],
    },
    {
      id: "backend",
      category: "Backend",
      iconName: "server",
      description: "Designing server logic and RESTful services",
      skills: [
        { name: "Node.js", level: 75 },
        { name: "Express", level: 74 },
        { name: "REST APIs", level: 78 },
      ],
    },
    {
      id: "database",
      category: "Database",
      iconName: "database",
      description: "Modeling relational and document data",
      skills: [
        { name: "MySQL", level: 76 },
        { name: "MongoDB", level: 72 },
      ],
    },
    {
      id: "tools",
      category: "Tools",
      iconName: "wrench",
      description: "Everyday workflow, debugging, and version control",
      skills: [
        { name: "Git", level: 80 },
        { name: "GitHub", level: 82 },
        { name: "VS Code", level: 90 },
        { name: "Postman", level: 78 },
      ],
    },
    {
      id: "fundamentals",
      category: "CS Fundamentals",
      iconName: "cpu",
      description: "Core computer science problem-solving base",
      skills: [
        { name: "DSA", level: 78 },
        { name: "OOP", level: 84 },
        { name: "DBMS", level: 80 },
        { name: "OS", level: 75 },
      ],
    },
  ] satisfies SkillGroup[],

  education: [
    {
      id: "btech",
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Babu Banarasi Das (BBD) University",
      location: "Lucknow, Uttar Pradesh, India",
      period: "4th Year · Expected Graduation [YEAR]",
      status: "Currently Pursuing",
      isCurrent: true,
      highlights: [
        "Focused on Full Stack Web Development, Data Structures & Algorithms, and Database Systems.",
        "Actively building end-to-end web projects and practicing problem-solving.",
      ],
    },
    {
      id: "class-12",
      degree: "Class XII (Senior Secondary)",
      institution: "[YOUR 12TH SCHOOL NAME]",
      location: "[CITY, STATE]",
      period: "[YEAR]",
      status: "Completed",
      highlights: [
        "Science & Mathematics stream (PCM).",
        "Percentage / CGPA: [SCORE]",
      ],
    },
    {
      id: "class-10",
      degree: "Class X (Secondary)",
      institution: "[YOUR 10TH SCHOOL NAME]",
      location: "[CITY, STATE]",
      period: "[YEAR]",
      status: "Completed",
      highlights: [
        "Built early interest in computers and logical reasoning.",
        "Percentage / CGPA: [SCORE]",
      ],
    },
  ] satisfies EducationItem[],

  projectsNote: "Exciting projects are in the works.",
  projects: [
    {
      id: "project-1",
      title: "Coming Soon — Project 01",
      teaser: "Full-stack web app, in progress",
      tags: ["React", "Node.js", "MongoDB"],
      status: "coming-soon",
    },
    {
      id: "project-2",
      title: "Coming Soon — Project 02",
      teaser: "RESTful API & authentication platform, in progress",
      tags: ["Express", "MySQL", "Tailwind CSS"],
      status: "coming-soon",
    },
    {
      id: "project-3",
      title: "Coming Soon — Project 03",
      teaser: "Interactive developer productivity tool, in progress",
      tags: ["React", "REST APIs", "Git"],
      status: "coming-soon",
    },
  ] satisfies ProjectItem[],

  experience: {
    headline: "Looking for my first opportunity. Ready to learn, build, and contribute.",
    subtext:
      "I haven't held a formal industry role yet, but I bring strong computer science fundamentals, consistent self-driven practice, and a mindset geared toward shipping reliable software.",
    strengths: [
      {
        title: "Quick Learner",
        description:
          "Comfortable picking up new frameworks, codebases, and engineering workflows rapidly.",
      },
      {
        title: "Team Player",
        description:
          "Clear communicator who values code reviews, feedback, and collaborative problem-solving.",
      },
      {
        title: "Strong Fundamentals",
        description:
          "Grounded in DSA, OOP, DBMS, and OS concepts for writing maintainable, efficient code.",
      },
      {
        title: "Ownership & Curiosity",
        description:
          "Eager to take on real tickets, debug thoroughly, and grow alongside senior mentors.",
      },
    ],
  },
} as const;
