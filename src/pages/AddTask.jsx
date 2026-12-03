import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Briefcase,
  House,
  Building2,
  Check,
  Save,
} from 'lucide-react'

import '../styles/add-task.css'

const categories = [
  {
    name: 'Trabajo',
    icon: Briefcase,
  },
  {
    name: 'Casa',
    icon: House,
  },
  {
    name: 'Negocios',
    icon: Building2,
  },
]

function AddTask({ addTask }) {
  const navigate = useNavigate()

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

    addTask({
      title,
      description,
      category,
    })

    navigate('/tareas')
  }

  return (
    <section className="add-task-page">
      <Link to="/tareas" className="add-task-back">
        <ArrowLeft size={18} />
        Volver a mis tareas
      </Link>

      <div className="page-heading">
        <h1>Nueva tarea</h1>

        <p>
          Agrega una nueva actividad y mantén tus pendientes
          organizados.
        </p>
      </div>

      <form
        className="task-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="task-form-heading">
          <h2>Información de la tarea</h2>

          <p>Completa los siguientes campos.</p>
        </div>

        {/* Nombre */}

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

        {/* Descripción */}

        <div className="task-form-group">
          <label htmlFor="description">
            Descripción
            <span className="required-mark"> *</span>
          </label>

          <textarea
            id="description"
            placeholder="Describe brevemente lo que necesitas hacer..."
            value={description}
            maxLength={500}
            rows={5}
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

        {/* Categoría */}

        <div className="task-form-group">
          <fieldset className="category-fieldset">
            <legend>
              Tipo de tarea
              <span className="required-mark"> *</span>
            </legend>

            <p className="category-description">
              Selecciona la categoría que mejor corresponda.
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

        {/* Acciones */}

        <div className="task-form-actions">
          <Link
            to="/tareas"
            className="task-cancel-button"
          >
            Cancelar
          </Link>

          <button
            type="submit"
            className="task-save-button"
          >
            <Save size={18} />
            Guardar tarea
          </button>
        </div>
      </form>
    </section>
  )
}

export default AddTask