const fields = [
  { name: 'name', label: 'Full name', type:'text', placeholder: 'Berna', autocomplete: 'name' },
  { name: 'title', label: 'Professional title',type: 'text', placeholder: 'Software developer' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'berna@email.com', autocomplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', placeholder: '(+251) 912-345-678', autocomplete: 'tel' },
  { name: 'location', label: 'Location', type: 'text', placeholder: 'City, Country'},
  { name: 'linkedin', label: 'LinkedIn', type: 'url', placeholder: 'bernabas-ab3/82383' },
  { name: 'github', label: 'GitHub', type: 'url', placeholder: 'bernabas-ab3' },
]

import '../styles/PersonalForm.css'

function PersonalForm({ personal, onChange }) {
  return (
    <section className="card">
      <div className="card-heading">
        <div>
          <h2>Personal details</h2>
        </div>
      </div>
      <div className="field-grid">
        {fields.map((field) => {
          const id = `personal-${field.name}`
          return (
            <label className="field" htmlFor={id} key={field.name}>
              {field.label}
              <input
                autoComplete={field.autocomplete}
                id={id}
                name={field.name}
                onChange={onChange}
                placeholder={field.placeholder}
                type={field.type}
                value={personal[field.name]}
              />
            </label>
          )
        })}
      </div>
    </section>
  )
}

export default PersonalForm
