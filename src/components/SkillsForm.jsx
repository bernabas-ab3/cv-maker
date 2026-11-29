import { useState } from 'react'
import { FaXmark } from 'react-icons/fa6'

import '../styles/SkillsForm.css'

function SkillsForm({ skills, onAdd, onRemove }) {
  const [skillDraft, setSkillDraft] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const skill = skillDraft.trim()
    if (!skill) return
    onAdd(skill)
    setSkillDraft('')
  }

  return (
    <section className="card">
      <div className="card-heading">
        <div>
          <h2>Skills</h2>
        </div>
      </div>

      <form className="skill-form" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="skill-draft">
          Add a skill
        </label>
        <input
          className="skill-input"
          id="skill-draft"
          onChange={(event) => setSkillDraft(event.target.value)}
          placeholder="React"
          type="text"
          value={skillDraft}
        />
        <button className="button button-primary skill-add" type="submit">
          Add
        </button>
      </form>

      {skills.length > 0 ? (
        <ul className="skill-list">
          {skills.map((skill, index) => (
            <li className="skill-chip" key={`${skill}-${index}`}>
              {skill}
              <button onClick={() => onRemove(index)} type="button" >
                <FaXmark />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-editor-note">Add your skills</p>
      )}
    </section>
  )
}
export default SkillsForm