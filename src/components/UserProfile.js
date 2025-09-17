import React, { useState } from 'react';

const UserProfile = ({ user }) => {
  const {
    personalInfo,
    about,
    skills,
    experience,
    projects,
    achievements,
    areasOfInterest,
    education
  } = user;

  const [profilePhoto, setProfilePhoto] = useState(null);

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfilePhoto(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="resume-container">
      {/* Header Section */}
      <div className="resume-header">
        <div className="header-content">
          <div className="photo-section">
            <div className="profile-photo-container">
              {profilePhoto ? (
                <img src={profilePhoto} alt="Profile" className="profile-photo" />
              ) : (
                <div className="photo-placeholder">
                  <span>📷</span>
                </div>
              )}
              <input
                type="file"
                id="photo-upload"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="photo-upload-input"
              />
              <label htmlFor="photo-upload" className="photo-upload-label">
                {profilePhoto ? 'Change Photo' : 'Add Photo'}
              </label>
            </div>
          </div>
          <div className="personal-info">
            <h1 className="name">{personalInfo.name}</h1>
            <h2 className="title">{personalInfo.title}</h2>
            <div className="contact-info">
            <div className="contact-item">
              <span className="contact-label">Email:</span>
              <span className="contact-value">{personalInfo.email}</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Phone:</span>
              <span className="contact-value">{personalInfo.phone}</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Location:</span>
              <span className="contact-value">{personalInfo.location}</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">LinkedIn:</span>
              <span className="contact-value">{personalInfo.linkedin}</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">GitHub:</span>
              <span className="contact-value">{personalInfo.github}</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Website:</span>
              <span className="contact-value">{personalInfo.website}</span>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="resume-content">
        {/* About Section */}
        <div className="resume-section">
          <h3 className="section-title">About Me</h3>
          <p className="about-text">{about}</p>
        </div>

        {/* Skills Section */}
        <div className="resume-section">
          <h3 className="section-title">Technical Skills</h3>
          <div className="skills-grid">
            <div className="skill-category">
              <h4 className="skill-category-title">Programming Languages & Technologies</h4>
              <div className="skill-tags">
                {skills.technical.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <h4 className="skill-category-title">Frameworks & Libraries</h4>
              <div className="skill-tags">
                {skills.frameworks.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <h4 className="skill-category-title">Tools & Platforms</h4>
              <div className="skill-tags">
                {skills.tools.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experience Section */}
        <div className="resume-section">
          <h3 className="section-title">Professional Experience</h3>
          <div className="experience-list">
            {experience.map((job, index) => (
              <div key={index} className="experience-item">
                <div className="experience-header">
                  <h4 className="job-title">{job.title}</h4>
                  <span className="job-duration">{job.duration}</span>
                </div>
                <p className="company-name">{job.company}</p>
                <ul className="responsibilities">
                  {job.responsibilities.map((responsibility, idx) => (
                    <li key={idx}>{responsibility}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Section */}
        <div className="resume-section">
          <h3 className="section-title">Key Projects</h3>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-item">
                <h4 className="project-name">{project.name}</h4>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <a href={`https://${project.link}`} target="_blank" rel="noopener noreferrer" className="project-link">
                  View Project
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="resume-section">
          <h3 className="section-title">Education</h3>
          <div className="education-item">
            <h4 className="degree">{education.degree}</h4>
            <p className="university">{education.university} • {education.year}</p>
            <p className="gpa">GPA: {education.gpa}</p>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="resume-section">
          <h3 className="section-title">Achievements & Certifications</h3>
          <ul className="achievements-list">
            {achievements.map((achievement, index) => (
              <li key={index} className="achievement-item">{achievement}</li>
            ))}
          </ul>
        </div>

        {/* Areas of Interest Section */}
        <div className="resume-section">
          <h3 className="section-title">Areas of Interest</h3>
          <div className="interests-list">
            {areasOfInterest.map((interest, index) => (
              <span key={index} className="interest-tag">{interest}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
