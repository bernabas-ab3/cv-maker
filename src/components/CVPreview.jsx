import CVEducation from './CVEducation.jsx'
import CVExperience from './CVExperience.jsx'
import CVHeader from './CVHeader.jsx'
import CVSkills from './CVSkills.jsx'
import '../styles/CVEntries.css'
import '../styles/CVPreview.css'

function CVPreview({ cvData }) {
  return (
    <section className="preview-column">
      <article className="cv-paper">
        <CVHeader personal={cvData.personal} />
        <CVExperience entries={cvData.experience} />
        <CVEducation entries={cvData.education} />
        <CVSkills skills={cvData.skills} />
      </article>
    </section>
  )
}

export default CVPreview
