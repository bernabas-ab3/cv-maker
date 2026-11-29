import { useState } from 'react'
import CVPreview from './components/CVPreview.jsx'
import FormPanel from './components/FormPanel.jsx'
import { downloadCvPdf } from './utils/downloadCvPdf.js'
import './styles/App.css'

function createEmptyCvData() {
  return {
    personal: {
      name: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
    },
    education: [],
    experience: [],
    skills: [],
  }
}

const exampleData = {
  personal: {
    name: 'Bernabas Abraham',
    title: 'Frontend Developer',
    email: 'bernabas410@email.com',
    phone: '(251) 961601620',
    location: 'Addis Ababa, Ethiopia',
    linkedin: 'bernabas-abraham-8252223a3',
    github: 'bernabas-ab3',
  },
  education: [
    {
      id: 'example-education-1',
      school: 'Addis Ababa University',
      degree: 'Bachelor of Science',
      field: 'Information Systems',
      from: '2024-09',
      to: '',
      location: 'Addis Ababa, Ethiopia',
    },
    {
      id: 'example-education-2',
      school: 'freeCodeCamp',
      degree: 'Developer Certification',
      field: 'Frontend Web Development & Responsive Design',
      from: '2024-01',
      to: '2024-06',
      location: 'Online',
    },
    {
      id: 'example-education-3',
      school: 'Menelik II Preparatory School',
      degree: 'High School Diploma',
      field: 'Natural Sciences',
      from: '2021-09',
      to: '2023-06',
      location: 'Addis Ababa, Ethiopia',
    },
  ],
  experience: [
    {
      id: 'example-experience-1',
      company: 'Northstar Studio',
      role: 'Frontend Developer',
      from: '2026-01',
      to: '',
      location: 'Addis Ababa, Ethiopia',
      description:
        'Built accessible, responsive product experiences with React.\nPartnered with design and product teams to ship customer-focused features.',
    },
    {
      id: 'example-experience-2',
      company: 'Brightside Digital',
      role: 'Web Development Intern',
      from: '2025-06',
      to: '2025-12',
      location: 'Addis Ababa, Ethiopia',
      description:
        'Created reusable interface components and improved page performance across client websites.\nTranslated Figma wireframes into clean, semantic HTML and CSS layouts.',
    },
    {
      id: 'example-experience-3',
      company: 'Horn Tech Solutions',
      role: 'Junior UI Developer',
      from: '2024-09',
      to: '2025-05',
      location: 'Addis Ababa, Ethiopia',
      description:
        'Developed interactive dashboard views and form validation flows using JavaScript and React.\nCollaborated with backend engineers to integrate RESTful APIs.',
    },
  ],
  skills: ['React', 'JavaScript', 'CSS', 'Accessibility', 'Figma'],
}

function createEntry(section) {
  const id = crypto.randomUUID()

  if (section === 'education') {
    return { id, school: '', degree: '', field: '', from: '', to: '', location: '' }
  }

  return {
    id,
    company: '',
    role: '',
    from: '',
    to: '',
    location: '',
    description: '',
  }
}

function App() {
  const [cvData, setCvData] = useState(createEmptyCvData)
  const [isPreviewMode, setIsPreviewMode] = useState(false)

  function handlePersonalChange(event) {
    const { name, value } = event.target
    setCvData((current) => ({
      ...current,
      personal: { ...current.personal, [name]: value },
    }))
  }

  function handleEntryChange(section, id, event) {
    const { name, value } = event.target
    setCvData((current) => ({
      ...current,
      [section]: current[section].map((entry) =>
        entry.id === id ? { ...entry, [name]: value } : entry,
      ),
    }))
  }

  function addEntry(section) {
    setCvData((current) => ({
      ...current,
      [section]: [...current[section], createEntry(section)],
    }))
  }

  function removeEntry(section, id) {
    setCvData((current) => ({
      ...current,
      [section]: current[section].filter((entry) => entry.id !== id),
    }))
  }

  function addSkill(skill) {
    const trimmedSkill = skill.trim()
    if (!trimmedSkill) return

    setCvData((current) => ({
      ...current,
      skills: [...current.skills, trimmedSkill],
    }))
  }

  function removeSkill(indexToRemove) {
    setCvData((current) => ({
      ...current,
      skills: current.skills.filter((_, index) => index !== indexToRemove),
    }))
  }

  function clearAll() {
    setCvData(createEmptyCvData())
    setIsPreviewMode(false)
  }

  function handleDownloadPdf() {
    downloadCvPdf(cvData)
  }

  return (
    <main className="app-shell">
      <section className="workspace">
        <div className="workspace-heading">
          <div>
            <h1>Build your resume</h1>
            <p>
              Add your details and watch your resume come together.
            </p>
          </div>
          <div className="toolbar">
            <button className="button button-quiet" onClick={clearAll} type="button">
              Clear all
            </button>
            <button
              className="button button-quiet"
              onClick={() => {
                setCvData(exampleData)
                setIsPreviewMode(false)
              }}
              type="button"
            >
              Load example
            </button>
            <button
              className="button button-quiet print-button"
              onClick={handleDownloadPdf}
              type="button"
            > Download PDF
            </button>
            <button
              className="button button-primary mode-button"
              onClick={() => setIsPreviewMode((current) => !current)}
              type="button"
              aria-pressed={isPreviewMode}
            >
              {isPreviewMode ? 'Edit resume' : 'Preview resume'}
            </button>
          </div>
        </div>

        <div className={`cv-builder${isPreviewMode ? ' preview-mode' : ''}`}>
          {!isPreviewMode && (
            <FormPanel
              cvData={cvData}
              onPersonalChange={handlePersonalChange}
              onEntryChange={handleEntryChange}
              onAddEntry={addEntry}
              onRemoveEntry={removeEntry}
              onAddSkill={addSkill}
              onRemoveSkill={removeSkill}
            />
          )}
          <CVPreview cvData={cvData} />
        </div>
     </section>
    </main>
  )
}

export default App
