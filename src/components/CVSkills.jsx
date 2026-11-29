import '../styles/CVSkills.css'

function CVSkills({ skills }) {
  if (skills.length === 0) return null

  return (
    <section className="cv-section">
      <h2>Skills</h2>
      <ul className="cv-skills">
        {skills.map((skill, index) => (
          <li key={`${skill}-${index}`}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}

export default CVSkills