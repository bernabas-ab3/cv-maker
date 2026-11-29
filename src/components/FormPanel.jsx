import EducationForm from './EducationForm.jsx'
import ExperienceForm from './ExperienceForm.jsx'
import PersonalForm from './PersonalForm.jsx'
import SkillsForm from './SkillsForm.jsx'

function FormPanel({
  cvData,
  onPersonalChange,
  onEntryChange,
  onAddEntry,
  onRemoveEntry,
  onAddSkill,
  onRemoveSkill,
}) {
  return (
    <section className="editor-panel">
      <PersonalForm
        personal={cvData.personal}
        onChange={onPersonalChange}
      />
    </section>
  )
}

export default FormPanel
