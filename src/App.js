import React from 'react';
import UserProfile from './components/UserProfile';

function App() {
  // Professional resume data to demonstrate props
  const resumeData = {
    personalInfo: {
      name: "Manjari R",
      title: "Full-Stack Developer",
      email: "manjari@raveendran@gmail.com",
      phone: "+91 8124907442",
      location: "Erode, TamilNadu",
      linkedin: "linkedin.com/in/manjari",
      github: "github.com/manjari",
      website: "manjari.dev"
    },
    about: "Experienced full-stack developer with 5+ years of expertise in building scalable web applications. Passionate about clean code, user experience, and emerging technologies. Proven track record of leading development teams and delivering high-quality software solutions.",
    skills: {
      technical: ["React", "Node.js", "Python", "MongoDB", "C", "Java"],
      frameworks: ["Express.js", "Vue.js"],
      tools: ["Git", "Figma"]
    },
    experience: [
      {
        title: "Full-Stack Developer",
        company: "TechCorp Solutions",
        duration: "2022 - Present",
        responsibilities: [
          "Led development of microservices architecture serving 100k+ users",
          "Mentored junior developers and conducted code reviews",
          "Reduced application load time by 40% through optimization"
        ]
      },
      {
        title: "Full-Stack Developer",
        company: "StartupXYZ",
        duration: "2020 - 2022",
        responsibilities: [
          "Built responsive web applications using React and Node.js",
          "Implemented CI/CD pipelines reducing deployment time by 60%",
          "Collaborated with design team to improve user experience"
        ]
      }
    ],
    projects: [
      {
        name: "E-Commerce Platform",
        description: "Full-stack e-commerce solution with payment integration",
        technologies: ["React", "Node.js", "MongoDB", "Stripe API"],
        link: "github.com/sarahjohnson/ecommerce"
      },
      {
        name: "Task Management App",
        description: "Real-time collaborative task management with team features",
        technologies: ["Vue.js", "Express.js", "Socket.io", "PostgreSQL"],
        link: "github.com/sarahjohnson/taskmanager"
      }
    ],
    achievements: [
      "AWS Certified Solutions Architect",
      "Led team that won 'Best Innovation' award at TechCorp 2023",
      "Speaker at ReactConf 2023 - 'Building Scalable React Applications'",
      "Contributed to 15+ open-source projects with 500+ GitHub stars"
    ],
    areasOfInterest: [
      "Artificial Intelligence & Machine Learning",
      "Blockchain Technology",
      "UI/UX Design Principles"
    ],
    education: {
      degree: "Bachelor of Information Technology",
      university: "Kongu Engineering College",
      year: "2023",
      cgpa: "8.69"
    }
  };

  return (
    <div className="app">
      <UserProfile user={resumeData} />
    </div>
  );
}

export default App;
