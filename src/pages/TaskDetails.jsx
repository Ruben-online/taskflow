import { useState } from 'react'
import {
  Link,
  useNavigate,
  useParams,
} from 'react-router-dom'

import {
  ArrowLeft,
  Briefcase,
  House,
  Building2,
  ListTodo,
  CalendarDays,
  Clock,
  CheckCircle2,
  Trash2,
  RotateCcw,
  FileText,
  AlertCircle,
} from 'lucide-react'

import DeleteTaskModal from '../components/DeleteTaskModal'

import '../styles/task-details.css'

const categoryIcons = {
  Trabajo: Briefcase,
  Casa: House,
  Negocios: Building2,
}

function TaskDetails({
  getTaskById,
  toggleTask,
  deleteTask,
}) {
  const { id } = useParams()
  const navigate = useNavigate()

  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const task = getTaskById(id)

  if (!task) {
    return (
      <section className="task-details-page">
        <div className="details-not-found">
          <div className="details-not-found-icon">
            <AlertCircle size={36} />
          </div>

          <h1>Tarea no encontrada</h1>

          <p>
            La tarea que buscas no existe o fue eliminada.
          </p>

          <Link
            to="/tareas"
            className="details-primary-button"
          >
            <ArrowLeft size={18} />
            Volver a mis tareas
          </Link>
        </div>
      </section>
    )
  }

  const CategoryIcon =
    categoryIcons[task.category] || ListTodo

  const StatusIcon = task.completed
    ? CheckCircle2
    : Clock

  const formattedDate = new Intl.DateTimeFormat('es-GT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(task.createdAt))

  function handleDelete(taskId) {
    deleteTask(taskId)
    setShowDeleteModal(false)
    navigate('/tareas', { replace: true })
  }

  return (
    <section className="task-details-page">
      <Link
        to="/tareas"
        className="details-back"
      >
        <ArrowLeft size={18} />
        Volver a mis tareas
      </Link>

      <div className="page-heading">
        <h1>Detalles de tarea</h1>

        <p>
          Consulta la información y administra el estado
          de tu tarea.
        </p>
      </div>

      <article className="details-card">

        {/* Encabezado */}

        <div className="details-card-header">
          <div className="details-category-icon">
            <CategoryIcon size={30} />
          </div>

          <span
            className={`details-status ${
              task.completed ? 'completed' : 'pending'
            }`}
          >
            <StatusIcon size={16} />

            {task.completed
              ? 'Completada'
              : 'Pendiente'}
          </span>
        </div>

        <div className="details-title">
          <span className="details-eyebrow">
            NOMBRE DE LA TAREA
          </span>

          <h2>{task.title}</h2>
        </div>

        {/* Descripción */}

        <div className="details-description">
          <div className="details-section-heading">
            <FileText size={18} />
            <h3>Descripción</h3>
          </div>

          <p>{task.description}</p>
        </div>

        {/* Información adicional */}

        <div className="details-information-grid">
          <div className="details-information-item">
            <div className="details-information-icon">
              <CategoryIcon size={21} />
            </div>

            <div>
              <p>Tipo de tarea</p>
              <strong>{task.category}</strong>
            </div>
          </div>

          <div className="details-information-item">
            <div className="details-information-icon">
              <CalendarDays size={21} />
            </div>

            <div>
              <p>Fecha de creación</p>
              <strong>{formattedDate}</strong>
            </div>
          </div>
        </div>

        {/* Acciones */}

        <div className="details-actions">
          <button
            type="button"
            className="details-delete-button"
            onClick={() => setShowDeleteModal(true)}
          >
            <Trash2 size={18} />
            Eliminar tarea
          </button>

          <button
            type="button"
            className={`details-primary-button ${
              task.completed ? 'restore-button' : ''
            }`}
            onClick={() => toggleTask(task.id)}
          >
            {task.completed ? (
              <>
                <RotateCcw size={18} />
                Marcar como pendiente
              </>
            ) : (
              <>
                <CheckCircle2 size={18} />
                Completar tarea
              </>
            )}
          </button>
        </div>
      </article>

      {showDeleteModal && (
        <DeleteTaskModal
          task={task}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
        />
      )}
    </section>
  )
}

export default TaskDetails