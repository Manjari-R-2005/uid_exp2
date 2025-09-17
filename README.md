# Professional Resume React App

A modern React resume/CV application demonstrating props usage with professional styling and comprehensive sections.

## Features

- **Professional Resume Layout**: Clean, organized sections for all resume components
- **Props-based Architecture**: Resume data passed as props to components
- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Print-ready Styling**: Optimized for PDF generation and printing
- **Modern Typography**: Professional fonts and spacing
- **Comprehensive Sections**: All essential resume sections included

## Resume Sections

- **Personal Information**: Name, title, contact details
- **About Me**: Professional summary
- **Technical Skills**: Categorized by type (languages, frameworks, tools)
- **Professional Experience**: Timeline with responsibilities
- **Key Projects**: Project showcase with technologies used
- **Education**: Academic background
- **Achievements & Certifications**: Professional accomplishments
- **Areas of Interest**: Professional interests and focus areas

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── components/
│   └── UserProfile.js    # Resume component
├── App.js               # Root component with resume data
├── index.js            # React entry point
└── styles.css          # Professional resume styles
```

## Props Structure

The UserProfile component expects a `user` prop with the following structure:

```javascript
{
  personalInfo: {
    name: string,
    title: string,
    email: string,
    phone: string,
    location: string,
    linkedin: string,
    github: string,
    website: string
  },
  about: string,
  skills: {
    technical: string[],
    frameworks: string[],
    tools: string[]
  },
  experience: [{
    title: string,
    company: string,
    duration: string,
    responsibilities: string[]
  }],
  projects: [{
    name: string,
    description: string,
    technologies: string[],
    link: string
  }],
  achievements: string[],
  areasOfInterest: string[],
  education: {
    degree: string,
    university: string,
    year: string,
    gpa: string
  }
}
```

## Customization

To customize the resume content, edit the `resumeData` object in `src/App.js` with your own information. The component will automatically render your data in a professional format.
