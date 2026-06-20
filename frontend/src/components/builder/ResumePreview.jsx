function ResumePreview({ formData }) {
  const {
    personalInfo = {},
    education = [],
    experience = [],
    skills = [],
    projects = [],
    certifications = [],
  } = formData || {};

  return (
    <div className="resume-preview">
      <h1 className="resume-name">
        {personalInfo.fullName || "Your Name"}
      </h1>

      <h3 className="resume-title">
        {personalInfo.title || "Professional Title"}
      </h3>

      <p className="resume-contact">
        {personalInfo.email || "Email"} | {personalInfo.phone || "Phone"}
      </p>

      <p className="resume-summary">
        {personalInfo.summary || "Professional summary will appear here."}
      </p>

      <section>
        <h2>Education</h2>
        {education.map((item, index) => (
          <div key={index}>
            <p>
              <strong>{item.degree}</strong> - {item.institute} ({item.year})
            </p>
          </div>
        ))}
      </section>

      <section>
        <h2>Experience</h2>
        {experience.map((item, index) => (
          <div key={index}>
            <p>
              <strong>{item.role}</strong> - {item.company}
            </p>
            <p>{item.duration}</p>
            <p>{item.description}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Skills</h2>
        <p>{skills.length ? skills.join(", ") : "Skills will appear here"}</p>
      </section>

      <section>
        <h2>Projects</h2>
        {projects.map((item, index) => (
          <div key={index}>
            <p><strong>{item.name}</strong></p>
            <p>{item.description}</p>
            <p>{item.link}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Certifications</h2>
        {certifications.map((item, index) => (
          <div key={index}>
            <p>
              {item.name} - {item.issuer} ({item.year})
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default ResumePreview;