import { Link } from 'react-router-dom'
import {
  Plus,
  ListTodo,
  Clock,
  CheckCircle2,
  ArrowRight,
  ClipboardList,
  Briefcase,
  House,
  Building2,
} from 'lucide-react'

import '../styles/home.css'

const categoryIcons = {
  Trabajo: Briefcase,
  Casa: House,
  Negocios: Building2,
}

function Home({ tasks, stats }) {
  const recentTasks = tasks.slice(0, 4)

  const summaryCards = [
    {
      label: 'Tareas totales',
      value: stats.total,
      icon: ListTodo,
      color: 'primary',
    },
    {
      label: 'Pendientes',
      value: stats.pending,
      icon: Clock,
      color: 'warning',
    },
    {
      label: 'Completadas',
      value: stats.completed,
      icon: CheckCircle2,
      color: 'success',
    },
  ]

  return (
    <section className="home-page">
      <div className="home-heading">
        <div className="page-heading">
          <span className="home-eyebrow">
            RESUMEN GENERAL
          </span>

          <h1>Mi día</h1>

          <p>
            Organiza tus pendientes y alcanza tus objetivos.
          </p>
        </div>

        <Link
          to="/tareas/nueva"
          className="home-primary-button"
        >
          <Plus size={20} />
          Nueva tarea
        </Link>
      </div>

      {/* Estadísticas */}

      <div className="summary-grid">
        {summaryCards.map(
          ({ label, value, icon: Icon, color }) => (
            <article
              className="summary-card"
              key={label}
            >
              <div className={`summary-icon ${color}`}>
                <Icon size={23} />
              </div>

              <div className="summary-information">
                <p>{label}</p>
                <strong>{value}</strong>
              </div>
            </article>
          )
        )}
      </div>

      {/* Progreso general */}

      <article className="progress-card">
        <div className="progress-heading">
          <div>
            <h2>Tu progreso</h2>

            <p>
              Cada tarea completada es un paso adelante.
            </p>
          </div>

          <strong className="progress-percentage">
            {stats.progress}%
          </strong>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-label="Progreso de tareas"
          aria-valuenow={stats.progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="progress-fill"
            style={{ width: `${stats.progress}%` }}
          />
        </div>

        <p className="progress-caption">
          {stats.completed} de {stats.total} tareas completadas
        </p>
      </article>

      {/* Tareas recientes */}

      <section className="recent-section">
        <div className="recent-heading">
          <h2>Tareas recientes</h2>

          <Link
            to="/tareas"
            className="view-all-link"
          >
            Ver todas
            <ArrowRight size={17} />
          </Link>
        </div>

        {recentTasks.length === 0 ? (
          <div className="home-empty-state">
            <div className="empty-state-icon">
              <ClipboardList size={34} />
            </div>

            <h3>Aún no tienes tareas</h3>

            <p>
              Agrega tu primera tarea y comienza a organizar
              tus actividades.
            </p>

            <Link
              to="/tareas/nueva"
              className="home-primary-button"
            >
              <Plus size={18} />
              Crear primera tarea
            </Link>
          </div>
        ) : (
          <div className="recent-task-list">
            {recentTasks.map((task) => {
              const CategoryIcon =
                categoryIcons[task.category] || ListTodo

              return (
                <Link
                  key={task.id}
                  to={`/tareas/${task.id}`}
                  className="recent-task"
                >
                  <div className="recent-task-icon">
                    <CategoryIcon size={21} />
                  </div>

                  <div className="recent-task-information">
                    <h3>{task.title}</h3>
                    <p>{task.category}</p>
                  </div>

                  <span
                    className={`recent-task-status ${
                      task.completed
                        ? 'completed'
                        : 'pending'
                    }`}
                  >
                    {task.completed
                      ? 'Completada'
                      : 'Pendiente'}
                  </span>

                  <ArrowRight
                    size={18}
                    className="recent-task-arrow"
                  />
                </Link>
              )
            })}
          </div>
        )}
      </section>
    </section>
  )
}

export default Home