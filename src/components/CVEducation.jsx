import { formatDateRange } from '../utils/cvFormatting.js'

function CVEducation({ entries }) {
  if (entries.length === 0) return null
  return (
    <section className="cv-section">
      <h2>Education</h2>
      {entries.map((entry) => {
        const dateRange = formatDateRange(entry.from, entry.to)
        return (
          <div className="cv-entry" key={entry.id}>
            <div className="cv-entry-main">
              <div className="cv-entry-heading">
                {entry.degree && <h3>{entry.degree}</h3>}
              </div>
              {entry.field && <p className="cv-entry-subtitle">{entry.field}</p>}
              {entry.school && <p className="cv-entry-subtitle">{entry.school}</p>}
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
export default CVEducation