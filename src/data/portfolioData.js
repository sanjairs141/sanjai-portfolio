// src/data/portfolioData.js

export const portfolioData = {
  // Global Info
  name: "SANJAI RAVICHANDRAN",
  logoText: "SANJAI RAVICHANDRAN",
  resumeUrl: "/resume.pdf",
  backgrounds: [],

  // Hero Section
  hero: {
    titleStart: "Building ",
    titleHighlight: "digital experiences",
    titleEnd: " that inspire.",
    subtitle: "I'm a software engineer specializing in building (and occasionally designing) exceptional, high-quality websites and applications.",
    primaryCta: {
      text: "View My Work",
      link: "#projects"
    },
    secondaryCta: {
      text: "Get In Touch",
      link: "#contact"
    }
  },

  // About Section
  about: {
    title: "About Me",
    subtitle: "A brief introduction",
    profileImg: "/profile.jpg",
    greeting: "Hello! I'm SANJAI RAVICHANDRAN",
    paragraphs: [
      "Aspiring UI/UX Designer and Front-End Developer with a strong interest in building intuitive, user-friendly, and visually engaging digital experiences. Currently pursuing a Bachelor of Engineering in Computer Science with hands-on experience in UI/UX design and web development. Skilled in creating wireframes, prototypes, and responsive user interfaces using modern web technologies including React JS. Passionate about applying design thinking principles to solve real-world problems and enhance user interaction. Experienced in usability testing and improving digital products through user-centered design. Seeking opportunities to contribute creative and technical skills in innovative development environments."
    ]
  },
  // education 
  education: {
    title: "Education",
    subtitle: "My educational journey",
    items: [
      {
        title: "Bachelor of Engineering in Computer Science and Engineering",
        school: "EGS Pillay Engineering College, Nagapattinam",
        year: "Present",
        description: "Pursuing a comprehensive curriculum encompassing software development, computer architecture, and modern web technologies."
      },
      {
        title: "Higher Secondary Education",
        school: "Sri Lalithaambiga Matriculation Higher Secondary School, Poonthottam",
        year: "Completed",
        description: "Graduated with a strong foundation in science, mathematics, and analytical problem-solving."
      }
    ]
  },
  // Skills Section
  skillsSection: {
    title: "My Skills",
    subtitle: "Technologies I work with"
  },
  skills: [
    { name: 'JavaScript (ES6+)', level: 90 },
    { name: 'React.js', level: 85 },
    { name: 'Node.js', level: 75 },
    { name: 'TypeScript', level: 80 },
    { name: 'HTML & CSS', level: 95 },
    { name: 'Next.js', level: 70 },
    { name: 'UI Design', level: 95 },
    { name: 'User Experience', level: 90 },
    { name: 'Design Thinking', level: 90 },
  ],

  // Projects Section
  projectsSection: {
    title: "Featured Work",
    subtitle: "Some things I've built recently"
  },
  projects: [
    {
      title: 'DOM Defender',
      description: 'An application designed specifically for hostelers and PG members.',
      tech: ['React', 'OpenAI', 'Figma'],
      link: '#',
      github: '#'
    }
  ],

  // Contact Section

  contact: {
    title: "Get In Touch",
    subtitle: "Let's build something together",
    buttonText: "Send Message",
    address: "Nagapattinam, Tamil Nadu, India",
    phone: "+91 76049 84364",
    email: "sanjai.rs545@gmail.com"
  },

  // Footer / Social Links
  socials: {
    github: "https://github.com/sanjairs141",
    linkedin: "https://linkedin.com/in/sanjai-ravichandran-ab64a2365",
    behance: "https://behance.net/sanjairavichandran"
  }
};
