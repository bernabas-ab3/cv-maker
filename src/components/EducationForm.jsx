import { FaXmark } from 'react-icons/fa6'

function EducationForm({ entries, onChange, onAdd, onRemove }) {
  return (
    <section className="card">
      <div className="card-heading">
          <h2>Education</h2>
      </div>
      {entries.length === 0 ? (
        <p className="empty-editor-note">Add your education</p>
      ) : (
        <div className="entry-list">
          {entries.map((entry, index) => (
            <div className="entry-card" key={entry.id}>
              <div className="entry-card-header">
                <span>Education {index + 1}</span>
                <button className="icon-button"
                  onClick={() => onRemove(entry.id)}
                  type="button">
                  <FaXmark />
                </button>
              </div>

              <div className="entry-card-fields">
                <label className="field">
                  School
                  <input
                    name="school"
                    onChange={(event) => onChange(entry.id, event)}
                    placeholder="University or school"
                    type="text"
                    value={entry.school}
                  />
                </label>

                <label className="field">
                  Degree
                  <input
                    name="degree"
                    onChange={(event) => onChange(entry.id, event)}
                    placeholder="Bachelor of Science"
                    type="text"
                    value={entry.degree}
                  />
                </label>
                <label className="field field-wide">
                  Field of study
                  <input name="field"
                    onChange={(event) => onChange(entry.id, event)}
                    placeholder="Information Systems"
                    type="text"
                    value={entry.field}
                  />
                </label>

                <label className="field field-wide">
                  Location
                  <input name="location"
                    onChange={(event) => onChange(entry.id, event)}
                    placeholder="City, Country"
                    type="text"
                    value={entry.location}/>
                </label>
                <label className="field">
                  Start date
                  <input
                    name="from"
                    onChange={(event) => onChange(entry.id, event)}
                    type="month"
                    value={entry.from}
                  />
                </label>

                <label className="field">
                  End date
                  <input
                    name="to"
                    onChange={(event) => onChange(entry.id, event)}
                    type="month"
                    value={entry.to}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      )}
      <button className="text-button add-entry" onClick={onAdd} type="button">
        + Add education
      </button>
    </section>
  )
}
export default EducationForm