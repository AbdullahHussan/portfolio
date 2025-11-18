// Mock data for portfolio website

export const personalInfo = {
  name: "Alex Morgan",
  role: "Full Stack Web Developer",
  tagline: "Building scalable web applications with modern technologies",
  bio: "Passionate Computer Science student with expertise in building responsive, user-friendly web applications. I specialize in full-stack development with React, Node.js, and Python, focusing on creating efficient solutions that solve real-world problems. Currently pursuing my degree while working on exciting projects that push the boundaries of web technology.",
  email: "alex.morgan@example.com",
  github: "https://github.com/alexmorgan",
  linkedin: "https://linkedin.com/in/alexmorgan",
  twitter: "https://twitter.com/alexmorgan"
};

export const skills = [
  {
    id: 1,
    category: "Frontend",
    technologies: [
      { name: "React", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "HTML/CSS", level: 90 },
      { name: "Tailwind CSS", level: 85 },
      { name: "TypeScript", level: 75 }
    ]
  },
  {
    id: 2,
    category: "Backend",
    technologies: [
      { name: "Node.js", level: 80 },
      { name: "Python", level: 85 },
      { name: "Django", level: 75 },
      { name: "FastAPI", level: 80 },
      { name: "Express.js", level: 75 }
    ]
  },
  {
    id: 3,
    category: "Database & Tools",
    technologies: [
      { name: "MongoDB", level: 80 },
      { name: "PostgreSQL", level: 75 },
      { name: "Git", level: 85 },
      { name: "Docker", level: 70 },
      { name: "REST APIs", level: 85 }
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce web application with user authentication, product management, shopping cart, and payment integration.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    id: 2,
    title: "Task Management Dashboard",
    description: "Real-time collaborative task management tool with drag-and-drop functionality, team collaboration features, and analytics.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    technologies: ["React", "Firebase", "Material-UI"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    id: 3,
    title: "Weather Forecast App",
    description: "Clean and intuitive weather application that provides real-time weather data, forecasts, and location-based suggestions.",
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&q=80",
    technologies: ["React", "OpenWeather API", "CSS3"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 4,
    title: "Blog Platform",
    description: "Modern blogging platform with markdown support, commenting system, and user profiles. Features SEO optimization and responsive design.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
    technologies: ["Django", "Python", "PostgreSQL", "Bootstrap"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    id: 5,
    title: "Portfolio Generator",
    description: "Dynamic portfolio website generator that allows users to create professional portfolios using customizable templates and themes.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
    technologies: ["React", "Node.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 6,
    title: "Chat Application",
    description: "Real-time messaging application with group chats, file sharing, and end-to-end encryption for secure communication.",
    image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&q=80",
    technologies: ["React", "Socket.io", "Node.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  }
];

export const experience = [
  {
    id: 1,
    type: "education",
    title: "Bachelor of Science in Computer Science",
    organization: "University Name",
    location: "City, Country",
    period: "2021 - 2025",
    description: "Focusing on software engineering, data structures, algorithms, and web development. Relevant coursework includes Database Systems, Web Technologies, and Software Design."
  },
  {
    id: 2,
    type: "work",
    title: "Freelance Web Developer",
    organization: "Self-Employed",
    location: "Remote",
    period: "2023 - Present",
    description: "Developing custom websites and web applications for small businesses and startups. Specialized in responsive design and modern JavaScript frameworks."
  },
  {
    id: 3,
    type: "work",
    title: "Web Development Intern",
    organization: "Tech Startup Inc.",
    location: "Remote",
    period: "Summer 2023",
    description: "Collaborated with the development team to build and maintain web applications. Implemented new features, fixed bugs, and improved application performance."
  }
];

export const softSkills = [
  "Problem Solving",
  "Team Collaboration",
  "Communication",
  "Time Management",
  "Adaptability",
  "Critical Thinking"
];
