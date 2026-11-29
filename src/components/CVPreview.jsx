import CVEducation from './CVEducation.jsx'
import CVExperience from './CVExperience.jsx'
import CVHeader from './CVHeader.jsx'
import CVSkills from './CVSkills.jsx'

function CVPreview({ cvData }) {
  return (
    <section className="preview-column">
      <article className="cv-paper">
        <CVHeader personal={cvData.personal} />
        
      </article>
    </section>
  )
}

export default CVPreview
