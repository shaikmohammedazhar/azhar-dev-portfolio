export const personal = {
  name: "Shaik Mohammed Azhar",
  firstName: "Mohammed Azhar",
  role: "Java Full Stack Developer",
  title: "Aspiring Software Engineer",
  tagline: "Building Modern Full-Stack Applications with Java, Spring Boot & React",
  subTagline: "Engineering reliable, secure, and performant software for real-world impact.",
  location: "Andhra Pradesh, India",
  email: "shaikmohammedazhar2003@gmail.com",
  linkedin: "https://linkedin.com/in/shaik-mohammed-azhar-4a1ba725b",
  github: "https://github.com/shaikmohammedazhar", // Update with real GitHub URL
  profileImage: "/profile.png",
  phone: "+91-7416764633",
  cgpa: "8.7",
  college: "G Pullaiah College of Engineering and Technology",
  degree: "B.Tech in Computer Science Engineering",
  graduationYear: "2026",
};

export const about = {
  paragraphs: [
    "I'm a Computer Science undergraduate at GPCET with a strong belief that the best engineers are built through building—not just studying. My journey started with programming fundamentals and has evolved into end-to-end full-stack development with Java, Spring Boot, React, and MySQL.",
    "I hold a ServiceNow CSA Certification and have hands-on experience designing REST APIs, implementing JWT-based authentication, and integrating relational databases into production-grade backend systems. My project work reflects my commitment to writing clean, maintainable, and scalable code.",
    "Currently deepening my expertise in Data Structures & Algorithms, System Design principles, and cloud platforms. I'm looking for an opportunity where I can contribute from day one, learn from experienced engineers, and grow fast.",
  ],
  highlights: [
    { label: "CGPA", value: "8.7 / 10" },
    { label: "Certifications", value: "3 Active" },
    { label: "Projects Built", value: "2+ Live" },
    { label: "Stack", value: "Java + React" },
  ],
};

export const skills = [
  {
    category: "Backend",
    icon: "Server",
    color: "#3B82F6",
    items: ["Java", "Spring Boot", "REST APIs", "JDBC", "JWT Auth", "MVC Architecture"],
  },
  {
    category: "Frontend",
    icon: "Monitor",
    color: "#60A5FA",
    items: ["React.js", "JavaScript", "HTML5", "CSS3"],
  },
  {
    category: "Database",
    icon: "Database",
    color: "#818CF8",
    items: ["MySQL", "DBMS Concepts", "Schema Design", "Query Optimization"],
  },
  {
    category: "Tools & DevOps",
    icon: "Tool",
    color: "#34D399",
    items: ["Git", "GitHub", "IntelliJ IDEA", "VS Code", "Agile Basics"],
  },
  {
    category: "Platform & Concepts",
    icon: "Layers",
    color: "#F59E0B",
    items: ["ServiceNow", "OOP Principles", "System Design Fundamentals", "DSA"],
  },
];

export const projects = [
  {
    id: "student-management",
    title: "Student Management System",
    subtitle: "Enterprise-Grade Academic Record Platform",
    description:
      "A secure, full-stack student management application built with Spring Boot and React. Features a role-based authentication system using JWT tokens, clean RESTful API design, and efficient MySQL data management — engineered to handle institutional-scale data with reliability.",
    longDescription:
      "Designed and implemented a production-ready web application that digitizes and automates student record management for educational institutions. The backend exposes structured REST endpoints covering full CRUD operations, protected with JWT-based stateless authentication. The MySQL schema was optimized for fast retrieval across large datasets.",
    tech: ["Java", "Spring Boot", "REST APIs", "MySQL", "JWT Authentication", "React"],
    metrics: [
      { label: "Manual Work Reduced", value: "80%" },
      { label: "API Endpoints", value: "12+" },
      { label: "Auth Security", value: "JWT" },
    ],
    highlights: [
      "Spring Boot REST API with structured endpoint architecture",
      "JWT-based stateless authentication for secure user sessions",
      "Role-based access control for admin and student roles",
      "MySQL integration with optimized relational schema",
      "Full CRUD operations for student records",
    ],
    impact: "Reduced manual record-handling overhead by ~80%, improved data retrieval speed, and provided a scalable foundation for future institutional features.",
    github: "https://github.com/shaikmohammedazhar",
    type: "Backend + Full Stack",
    accent: "#3B82F6",
    featured: true,
  },
  {
    id: "plagiarism-checker",
    title: "Code Plagiarism Checker",
    subtitle: "Intelligent Similarity Detection Engine",
    description:
      "An automated plagiarism detection system leveraging TF-IDF vectorization and cosine similarity to identify duplicate and near-duplicate code submissions — reducing manual review effort significantly.",
    longDescription:
      "Built an NLP-powered tool that preprocesses raw text through tokenization, normalization, and stop-word removal, then applies TF-IDF vectorization to represent documents in a high-dimensional space. Cosine similarity is calculated to produce accurate similarity scores between submissions.",
    tech: ["Python", "TF-IDF", "Cosine Similarity", "NLP", "Text Preprocessing"],
    metrics: [
      { label: "Detection Accuracy", value: "High" },
      { label: "Manual Review Saved", value: "Significant" },
      { label: "Algorithm", value: "TF-IDF" },
    ],
    highlights: [
      "TF-IDF vectorization for semantic document representation",
      "Cosine similarity computation for accurate comparison",
      "Text preprocessing: tokenization, normalization, stop-word removal",
      "Automated similarity scoring across multiple document pairs",
      "Scalable to large batches of submissions",
    ],
    impact: "Eliminated manual code comparison bottlenecks and enabled automated, scalable plagiarism detection across institutional submissions.",
    github: "https://github.com/shaikmohammedazhar",
    type: "Algorithm + Python",
    accent: "#818CF8",
    featured: true,
  },
];

export const certifications = [
  {
    title: "ServiceNow Certified System Administrator (CSA)",
    issuer: "ServiceNow",
    year: "2024",
    description: "Industry-recognized certification validating platform administration, workflow automation, and service management on the ServiceNow platform.",
    icon: "Award",
    color: "#3B82F6",
    badge: "Industry Certified",
  },
  {
    title: "Java Programming Certification",
    issuer: "Codetantra",
    year: "2023",
    description: "Comprehensive certification covering core Java, OOP principles, exception handling, collections, and practical programming patterns.",
    icon: "Code2",
    color: "#60A5FA",
    badge: "Core Java",
  },
  {
    title: "ACE DSA Mastery with Java",
    issuer: "ExcelR",
    year: "2025",
    description: "Advanced certification in Data Structures & Algorithms using Java — covering arrays, linked lists, trees, graphs, sorting, and dynamic programming.",
    icon: "Cpu",
    color: "#818CF8",
    badge: "DSA Expert",
  },
];

export const education = [
  {
    degree: "Bachelor of Technology — Computer Science Engineering",
    institution: "G Pullaiah College of Engineering and Technology",
    period: "2022 – 2026",
    score: "CGPA: 8.7",
    type: "primary",
    icon: "GraduationCap",
  },
  {
    degree: "Board of Intermediate (MPC)",
    institution: "Sri Venkateswara Junior College, Dhone",
    period: "2020 – 2022",
    score: "92.4%",
    type: "secondary",
    icon: "BookOpen",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Sri Vidyanikethan High School, Veldurthi",
    period: "2019 – 2020",
    score: "98%",
    type: "secondary",
    icon: "BookOpen",
  },
];

export const journey = [
  { step: "01", title: "Programming Fundamentals", desc: "Built a strong foundation in logic, problem decomposition, and algorithmic thinking." },
  { step: "02", title: "Java Core Development", desc: "Mastered OOP, exception handling, collections, and Java ecosystem essentials." },
  { step: "03", title: "Spring Boot & REST APIs", desc: "Built backend services with structured API design, dependency injection, and MVC." },
  { step: "04", title: "React Frontend", desc: "Developed responsive, component-driven UIs with state management and hooks." },
  { step: "05", title: "Database Engineering", desc: "Designed relational schemas, wrote optimized SQL queries, and integrated MySQL." },
  { step: "06", title: "ServiceNow Platform", desc: "Earned CSA certification and explored enterprise workflow automation." },
  { step: "07", title: "DSA & Problem Solving", desc: "Actively sharpening algorithmic skills for competitive engineering interviews." },
  { step: "08", title: "Software Engineering Career", desc: "Ready to contribute, collaborate, and grow at a top-tier engineering team." },
];

export const strengths = [
  {
    icon: "Zap",
    title: "Fast Learner",
    desc: "I ramp up on new technologies and frameworks rapidly through hands-on building and deliberate practice.",
  },
  {
    icon: "GitBranch",
    title: "Project-Driven Mindset",
    desc: "I learn by building. Every concept I study gets applied in a real project — not just notes.",
  },
  {
    icon: "Shield",
    title: "Security-Aware Engineering",
    desc: "From JWT authentication to role-based access, I build with security baked in from the start.",
  },
  {
    icon: "Users",
    title: "Team Collaboration",
    desc: "Comfortable working in Agile environments, communicating across functions, and shipping together.",
  },
  {
    icon: "Target",
    title: "Problem Solver",
    desc: "I approach complex problems systematically — breaking them down, identifying constraints, and engineering the right solution.",
  },
  {
    icon: "TrendingUp",
    title: "Growth Mindset",
    desc: "Continuous improvement is non-negotiable. I track my learning, reflect on failures, and iterate constantly.",
  },
];

export const currentlyLearning = [
  "System Design fundamentals (scalability, caching, load balancing)",
  "Advanced Spring Boot (microservices, Spring Security, Spring Cloud)",
  "React ecosystem (Next.js, TypeScript, state management)",
  "Data Structures & Algorithms for FAANG-level interviews",
  "Cloud platforms (AWS fundamentals)",
  "Docker & containerization basics",
];

export const philosophy = {
  quote:
    "Software engineering is not about writing code — it's about solving real problems with the right level of precision, reliability, and elegance.",
  principles: [
    { title: "Build First", desc: "Real understanding comes from shipping working software, not just reading about it." },
    { title: "Clean Code", desc: "Code is read far more than it's written. I prioritize clarity, maintainability, and intent." },
    { title: "Own the System", desc: "Understanding every layer — from database to UI — makes me a better engineer at every layer." },
    { title: "Ship & Iterate", desc: "Done is better than perfect. Deliver value early, gather feedback, and improve continuously." },
  ],
};

export const whyHireMe = [
  {
    icon: "Rocket",
    title: "Immediate Contributor",
    desc: "With hands-on project experience in Spring Boot, REST APIs, React, and MySQL, I can contribute to real codebases from week one — not month three.",
  },
  {
    icon: "Award",
    title: "Industry-Certified",
    desc: "ServiceNow CSA certified and holding active Java and DSA credentials — demonstrating commitment to verified professional standards.",
  },
  {
    icon: "Code2",
    title: "Full-Stack Depth",
    desc: "I understand both sides of the stack. I can own features end-to-end: from API design to React components to database schema.",
  },
  {
    icon: "Brain",
    title: "Engineering Mindset",
    desc: "I think beyond syntax — I consider performance, security, scalability, and maintainability in every technical decision.",
  },
];
