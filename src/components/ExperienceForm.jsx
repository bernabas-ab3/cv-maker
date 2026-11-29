import { FaXmark } from 'react-icons/fa6'

function ExperienceForm({ entries, onChange, onAdd, onRemove }) {
  return (
    <section className="card">
      <div className="card-heading">
        <div>
          <h2>Work experience</h2>
        </div>
      </div>
      {entries.length === 0 ? (
        <p className="empty-editor-note">Add your work experience</p>
      ) : (
        <div className="entry-list">
          {entries.map((entry, index) => (
            <div className="entry-card" key={entry.id}>
              <div className="entry-card-header">
                <span>Experience {index + 1}</span>
                <button className="icon-button"
                  onClick={() => onRemove(entry.id)}
                  type="button">
                  <FaXmark />
                </button>
              </div>

              <div className="entry-card-fields">
                <label className="field">
                  Company
                  <input
                    name="company"
                    onChange={(event) => onChange(entry.id, event)}
                    placeholder="Company name"
                    type="text"
                    value={entry.company}
                  />
                </label>

                <label className="field">
                  Role
                  <input
                    name="role"
                    onChange={(event) => onChange(entry.id, event)}
                    placeholder="Your job title"
                    type="text"
                    value={entry.role}
                  />
                </label>

                <label className="field field-wide">
                  Location
                  <input
                    name="location"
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

                <label className="field field-wide">
                  Description
                  <textarea
                    name="description"
                    onChange={(event) => onChange(entry.id, event)}
                    placeholder="Share your contributions and results"
                    value={entry.description}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      )}
      <button className="text-button add-entry" onClick={onAdd} type="button">
        + Add experience
      </button>
    </section>
  )
}

export default ExperienceForm