import { useState } from 'react'
import {
  Briefcase,
  House,
  Building2,
  Check,
  Save,
} from 'lucide-react'

import Modal from '../components/Modal'
import '../styles/add-task.css'

const categories = [
  { name: 'Trabajo', icon: Briefcase },
  { name: 'Casa', icon: House },
  { name: 'Negocios', icon: Building2 },
]

function AddTask({ addTask, onClose }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [errors, setErrors] = useState({})

  function clearError(field) {
    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: '',
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const validationErrors = {}

    if (!title.trim()) {
      validationErrors.title = 'Ingresa el nombre de la tarea.'
    }

    if (!description.trim()) {
      validationErrors.description = 'Ingresa una descripción.'
    }

    if (!categories.some((item) => item.name === category)) {
      validationErrors.category = 'Selecciona un tipo de tarea.'
    }

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    addTask({ title, description, category })
    onClose()
  }

  return (
    <Modal
      title="Nueva tarea"
      onClose={onClose}
      wide
    >
      <form
        className="task-form task-form-modal"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="task-form-group">
          <label htmlFor="title">
            Nombre de la tarea
            <span className="required-mark"> *</span>
          </label>

          <input
            id="title"
            type="text"
            placeholder="Ej. Preparar presentación"
            value={title}
            maxLength={80}
            required
            aria-invalid={Boolean(errors.title)}
            className={errors.title ? 'input-error' : ''}
            onChange={(event) => {
              setTitle(event.target.value)
              clearError('title')
            }}
          />

          <div className="field-information">
            {errors.title ? (
              <span className="field-error" role="alert">
                {errors.title}
              </span>
            ) : (
              <span />
            )}

            <span className="character-counter">
              {title.length}/80
            </span>
          </div>
        </div>

        <div className="task-form-group">
          <label htmlFor="description">
            Descripción
            <span className="required-mark"> *</span>
          </label>

          <textarea
            id="description"
            placeholder="Describe lo que necesitas hacer..."
            value={description}
            maxLength={500}
            rows={4}
            required
            aria-invalid={Boolean(errors.description)}
            className={errors.description ? 'input-error' : ''}
            onChange={(event) => {
              setDescription(event.target.value)
              clearError('description')
            }}
          />

          <div className="field-information">
            {errors.description ? (
              <span className="field-error" role="alert">
                {errors.description}
              </span>
            ) : (
              <span />
            )}

            <span className="character-counter">
              {description.length}/500
            </span>
          </div>
        </div>

        <div className="task-form-group">
          <fieldset className="category-fieldset">
            <legend>
              Tipo de tarea
              <span className="required-mark"> *</span>
            </legend>

            <p className="category-description">
              Selecciona la categoría correspondiente.
            </p>

            <div className="category-options">
              {categories.map(({ name, icon: Icon }) => (
                <button
                  type="button"
                  key={name}
                  aria-pressed={category === name}
                  className={`category-option ${
                    category === name ? 'selected' : ''
                  }`}
                  onClick={() => {
                    setCategory(name)
                    clearError('category')
                  }}
                >
                  <span className="category-option-icon">
                    <Icon size={24} />
                  </span>

                  <span>{name}</span>

                  {category === name && (
                    <span className="category-check">
                      <Check size={12} />
                    </span>
                  )}
                </button>
              ))}
            </div>

            {errors.category && (
              <span className="field-error" role="alert">
                {errors.category}
              </span>
            )}
          </fieldset>
        </div>

        <div className="task-form-actions">
          <button
            type="button"
            className="task-cancel-button"
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="task-save-button"
          >
            <Save size={18} />
            Guardar tarea
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default AddTask