import { formatDateRange } from '../utils/cvFormatting.js'
function CVExperience({ entries }) {
  if (entries.length === 0) return null
  return (
    <section className="cv-section">
      <h2>Professional Experience</h2>
      {entries.map((entry) => {
        const dateRange = formatDateRange(entry.from, entry.to, true)

        return (
          <div className="cv-entry" key={entry.id}>
            <div className="cv-entry-main">
              <div className="cv-entry-heading">
                {entry.role && <h3>{entry.role}</h3>}
              </div>
              {entry.company && <p className="cv-entry-subtitle">{entry.company}</p>}
              {entry.description && (
                <p className="cv-entry-description">{entry.description}</p>
              )}
            </div>

            <div className="cv-entry-meta">
              {dateRange && <span>{dateRange}</span>}
              {entry.location && <span>{entry.location}</span>}
            </div>
          </div>
        )
      })}
    </section>
  )
}
export default CVExperience