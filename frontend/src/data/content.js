export const profile = {
    name: "Aditi Ajay Marne",
    firstName: "Aditi",
    title: "Full Stack Developer (Fresher)",
    location: "Pune, India",
    email: "marneaditi2@gmail.com",
    linkedin: "https://www.linkedin.com/in/aditimarne",
    github: "https://github.com/aditimarne",
    badge: "Available for full-time fresher roles",
    cvUrl: "/documents/Aditi_Marne_CV.pdf",
};

export const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
];

export const typingPhrases = [
    "Full Stack Developer",
    "Python | FastAPI | React | Next.js",
    "AI-integrated web apps",
];

export const about = {
    paragraph:
        "Hello, I'm Aditi, a full stack developer from Pune who enjoys turning ideas into working, deployed products. I work across the stack using Python, Java, JavaScript, TypeScript, FastAPI, Django REST Framework, React, Next.js, Angular, Spring Boot, PostgreSQL and MongoDB. I've independently built and deployed two applications: a Battery Health Prediction Platform using machine learning and an AI-powered Learning Companion with authentication, session history and AI conversations. I've gained hands-on experience with REST APIs, Docker, AWS EC2, Nginx, Render, Vercel, Git and troubleshooting deployment issues. I also completed a six-month Angular development internship and am continuously expanding my skills. I'm looking for a full-time software developer role where I can build real-world products and grow with a team. Take a look at my projects below or get in touch!",
    openTo: ["Pune", "Mumbai", "Bangalore", "Hyderabad"],
    platforms: ["AWS EC2", "Vercel", "Render", "Hugging Face Spaces", "Docker", "Nginx", "HTTPS / SSL"],
};

export const marqueeItems = [
    "Full Stack Developer",
    "Python · FastAPI",
    "React · Next.js · Angular",
    "AI-integrated web apps",
    "AWS EC2 · Docker · Nginx",
    "PostgreSQL · MongoDB",
    "Pune, India",
    "Open to full-time fresher roles",
];

export const skillGroups = [
    {
        id: "frontend",
        name: "Frontend",
        icon: "Layout",
        items: ["React.js", "Next.js", "Angular", "JavaScript", "TypeScript", "HTML5", "CSS3"],
    },
    {
        id: "backend",
        name: "Backend and APIs",
        icon: "Server",
        items: ["Python", "FastAPI", "Django REST Framework", "REST APIs", "JWT Authentication", "Postman"],
    },
    {
        id: "databases",
        name: "Databases",
        icon: "Database",
        items: ["PostgreSQL (via ORM/Supabase)", "MongoDB"],
    },
    {
        id: "cloud",
        name: "Cloud and DevOps",
        icon: "Cloud",
        items: [
            "AWS EC2",
            "Docker",
            "Nginx",
            "HTTPS/SSL (Certbot)",
            "Vercel",
            "Render",
            "Hugging Face Spaces",
            "Linux",
        ],
    },
    {
        id: "ai",
        name: "AI Integration",
        icon: "Brain",
        items: [
            "LLM integration (Vapi AI)",
            "Hugging Face Inference API",
            "AI-assisted development (Claude, ChatGPT)",
        ],
    },
    {
        id: "tools",
        name: "Tools and Practices",
        icon: "Wrench",
        items: [
            "Git",
            "GitHub",
            "Agile",
            "code reviews",
            "debugging",
            "root cause analysis",
            "functional and API testing",
        ],
    },
];

export const projects = [
    {
        id: "learning-companion-saas",
        index: "01",
        title: "AI-Powered Learning Companion SaaS Platform",
        description:
            "Full-stack SaaS with authentication, session history, search and an AI conversation module that integrates the Vapi AI (LLM) assistant through REST APIs. Deployed on AWS EC2 (Docker, Nginx, HTTPS) and Vercel; fixed integration, configuration and server memory issues through debugging.",
        tech: ["Next.js", "TypeScript", "Python", "FastAPI", "Supabase (PostgreSQL)", "AWS EC2", "Docker", "Nginx"],
        links: [
            { label: "Live Demo · Vercel", url: "https://saasapp-rosy.vercel.app" },
            { label: "Live Demo · AWS EC2", url: "https://aditisaas.duckdns.org" },
        ],
        github: "https://github.com/aditimarne",
        highlights: [
            "Full-stack SaaS with authentication, session history and search",
            "AI conversation module integrating the Vapi AI (LLM) assistant through REST APIs",
            "Deployed on AWS EC2 (Docker, Nginx, HTTPS) and Vercel",
            "Fixed integration, configuration and server memory issues through debugging",
        ],
        image: "/screenshots/chatsphere.png",
    },
    {
        id: "battery-health-prediction",
        index: "02",
        title: "Battery Health Prediction Platform",
        description:
            "RESTful backend in FastAPI that serves pre-trained XGBoost and LSTM models through the Hugging Face Inference API, with Django REST Framework authentication and a React frontend. Deployed as separate services on Hugging Face Spaces, Render and Vercel; resolved dependency, CORS and environment-configuration issues.",
        tech: ["ReactJS", "Python", "FastAPI", "Django REST Framework", "MongoDB", "Hugging Face"],
        links: [{ label: "Live Demo", url: "https://evbatteryhealth.vercel.app" }],
        github: "https://github.com/aditimarne",
        highlights: [
            "FastAPI RESTful backend serving pre-trained XGBoost and LSTM models through the Hugging Face Inference API",
            "Django REST Framework authentication with a React frontend",
            "Deployed as separate services on Hugging Face Spaces, Render and Vercel",
            "Resolved dependency, CORS and environment-configuration issues",
        ],
        image: "/screenshots/battery-health.png",
    },
    {
        id: "smart-expense-splitter",
        index: "03",
        title: "Smart Expense Splitter",
        tag: "Open-source contribution / exploration",
        description:
            "Set up and ran an open-source expense-sharing app, explored its backend architecture and database configuration, and troubleshot build and environment issues.",
        tech: ["Java 17", "Spring Boot", "Maven", "MySQL"],
        links: [],
        github: "https://github.com/aditimarne",
        highlights: [
            "Set up and ran an open-source expense-sharing app",
            "Explored its backend architecture and database configuration",
            "Troubleshot build and environment issues",
        ],
        image: "/screenshots/Smartsplit.png",
    },
];

export const experience = [
    {
        id: "infotools",
        period: "May 2026 — August 2026",
        role: "Operations Intern",
        org: "InfoTools",
        location: "Pune",
        bullets: [
            "Tested PHP files for functional issues and helped clients with technical queries such as file upload and access problems",
            "Maintained and validated Excel and Google Sheets reports using formulas, macros and scripts",
            "Created digital brochures and kept structured records of outreach",
        ],
    },
    {
        id: "techonsy",
        period: "December 2023 — June 2024",
        role: "Intern Engineer, Frontend Developer (Angular)",
        org: "Techonsy Software Pvt Ltd",
        location: "Pune",
        bullets: [
            "Built responsive Angular modules (Courses Registration, Admission Management, Enquiry Management) and integrated REST APIs with backend developers",
            "Diagnosed UI issues across screen sizes",
            "Took part in code reviews and Git branching in an Agile team",
        ],
    },
];

export const education = {
    degree: {
        name: "B.E. Computer Engineering",
        university: "Savitribai Phule Pune University (SPPU)",
        college: "PVPIT College",
        period: "December 2021 — June 2025",
    },
    items: [
        {
            id: "mean-mern",
            icon: "BadgeCheck",
            title: "MEAN/MERN Stack Development certification",
            org: "Linkcode Technologies",
            period: "2024",
        },
        {
            id: "webathon",
            icon: "Trophy",
            title: "1st Prize, Webathon 3.0",
            org: "Inter-batch web development competition, Linkcode Technologies",
            period: "2024",
        },
    ],
};
