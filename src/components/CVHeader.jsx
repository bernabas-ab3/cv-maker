import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationDot,
  FaPhone,
} from 'react-icons/fa6'

import '../styles/CVHeader.css'

function CVHeader({ personal }) {
  return (
    <header className="cv-header">
      {personal.name && <h2>{personal.name}</h2>}
      {personal.title && <p className="cv-header-title">{personal.title}</p>}

      <div className="cv-contact">
        {personal.email && (
          <span className="cv-contact-item">
            <FaEnvelope className="cv-contact-icon" />
            <a href={`mailto:${personal.email}`}>{personal.email}</a>
          </span>
        )}
        {personal.phone && (
          <span className="cv-contact-item">
            <FaPhone className="cv-contact-icon" />
            <a href={`tel:${personal.phone}`}>{personal.phone}</a>
          </span>
        )}
        {personal.location && (
          <span className="cv-contact-item">
            <FaLocationDot className="cv-contact-icon" />
            <span>{personal.location}</span>
          </span>
        )}
        {personal.linkedin && (
          <span className="cv-contact-item">
            <FaLinkedin className="cv-contact-icon" />
            <a
              href={`https://www.linkedin.com/in/${personal.linkedin}`}
              target="_blank"
              rel="noreferrer"
            >
              {personal.linkedin}
            </a>
          </span>
        )}
        {personal.github && (
          <span className="cv-contact-item">
            <FaGithub className="cv-contact-icon" />
            <a
              href={`https://github.com/${personal.github}`}
              target="_blank"
              rel="noreferrer"
            >
              {personal.github}
            </a>
          </span>
        )}
      </div>
    </header>
  )
}

export default CVHeader