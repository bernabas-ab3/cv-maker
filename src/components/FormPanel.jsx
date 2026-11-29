import EducationForm from './EducationForm.jsx'
import ExperienceForm from './ExperienceForm.jsx'
import PersonalForm from './PersonalForm.jsx'
import SkillsForm from './SkillsForm.jsx'
import '../styles/FormEntries.css'
import '../styles/FormPanel.css'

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
      <EducationForm
        entries={cvData.education}
        onChange={(id, event) => onEntryChange('education', id, event)}
        onAdd={() => onAddEntry('education')}
        onRemove={(id) => onRemoveEntry('education', id)}
      />
      <ExperienceForm
        entries={cvData.experience}
        onChange={(id, event) => onEntryChange('experience', id, event)}
        onAdd={() => onAddEntry('experience')}
        onRemove={(id) => onRemoveEntry('experience', id)}
      />
      <SkillsForm
        skills={cvData.skills}
        onAdd={onAddSkill}
        onRemove={onRemoveSkill}
      />
    </section>
  )
}

export default FormPanel
