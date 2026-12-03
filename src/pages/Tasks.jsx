import { useState } from 'react'
import {
  Link,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import {
  Check,
  Trash2,
  ChevronRight,
  ClipboardList,
  Briefcase,
  House,
  Building2,
  Plus,
  ListTodo,
} from 'lucide-react'

import AddTask from './AddTask'
import DeleteTaskModal from '../components/DeleteTaskModal'

import '../styles/tasks.css'
import '../styles/tasks-dialogs.css'

const categoryIcons = {
  Trabajo: Briefcase,
  Casa: House,
  Negocios: Building2,
}

function Tasks({ tasks, addTask, toggleTask, deleteTask }) {
  const navigate = useNavigate()
  const location = useLocation()

  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [taskToDelete, setTaskToDelete] = useState(null)

  const showAddModal = location.pathname === '/tareas/nueva'

  const pendingCount = tasks.filter(
    (task) => !task.completed
  ).length

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length

  const filters = [
    {
      value: 'all',
      label: 'Todas',
      count: tasks.length,
    },
    {
      value: 'pending',
      label: 'Pendientes',
      count: pendingCount,
    },
    {
      value: 'completed',
      label: 'Completadas',
      count: completedCount,
    },
  ]

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'pending' && !task.completed) ||
      (statusFilter === 'completed' && task.completed)

    const matchesCategory =
      categoryFilter === 'all' ||
      task.category === categoryFilter

    return matchesStatus && matchesCategory
  })

  function resetFilters() {
    setStatusFilter('all')
    setCategoryFilter('all')
  }

  function closeAddModal() {
    navigate('/tareas', { replace: true })
  }

  function handleAddTask(data) {
    addTask(data)
    resetFilters()
  }

  function handleDeleteTask(id) {
    deleteTask(id)
    setTaskToDelete(null)
  }

  return (
    <section className="tasks-page">
      <div className="tasks-page-header">
        <div className="page-heading">
          <h1>Mis tareas</h1>
          <p>Consulta y administra todas tus actividades.</p>
        </div>

        {tasks.length > 0 && (
          <Link
            to="/tareas/nueva"
            className="tasks-primary-button"
          >
            <Plus size={19} />
            Nueva tarea
          </Link>
        )}
      </div>

      {/* Filtros */}

      <div className="tasks-filters">
        <div
          className="status-filters"
          aria-label="Filtrar por estado"
        >
          {filters.map(({ value, label, count }) => (
            <button
              key={value}
              type="button"
              aria-pressed={statusFilter === value}
              className={`status-filter ${
                statusFilter === value ? 'active' : ''
              }`}
              onClick={() => setStatusFilter(value)}
            >
              {label}

              <span className="filter-count">
                {count}
              </span>
            </button>
          ))}
        </div>

        <div className="category-filter">
          <label htmlFor="task-category-filter">
            Tipo de tarea
          </label>

          <select
            id="task-category-filter"
            value={categoryFilter}
            onChange={(event) =>
              setCategoryFilter(event.target.value)
            }
          >
            <option value="all">Todos los tipos</option>
            <option value="Trabajo">Trabajo</option>
            <option value="Casa">Casa</option>
            <option value="Negocios">Negocios</option>
          </select>
        </div>
      </div>

      {/* Resultados */}

      <div className="tasks-results">
        <p>
          {filteredTasks.length}{' '}
          {filteredTasks.length === 1
            ? 'tarea encontrada'
            : 'tareas encontradas'}
        </p>
      </div>

      {/* Listado */}

      {filteredTasks.length > 0 ? (
        <div className="tasks-list">
          {filteredTasks.map((task) => {
            const CategoryIcon =
              categoryIcons[task.category] || ListTodo

            return (
              <article
                key={task.id}
                className={`task-card ${
                  task.completed ? 'is-completed' : ''
                }`}
              >
                <button
                  type="button"
                  className={`task-toggle ${
                    task.completed ? 'checked' : ''
                  }`}
                  aria-label={
                    task.completed
                      ? `Marcar ${task.title} como pendiente`
                      : `Completar ${task.title}`
                  }
                  aria-pressed={task.completed}
                  title={
                    task.completed
                      ? 'Marcar como pendiente'
                      : 'Completar tarea'
                  }
                  onClick={() => toggleTask(task.id)}
                >
                  {task.completed && <Check size={19} />}
                </button>

                <Link
                  to={`/tareas/${task.id}`}
                  className="task-information"
                >
                  <h2>{task.title}</h2>

                  <p className="task-description">
                    {task.description}
                  </p>

                  <div className="task-meta">
                    <span className="task-category-badge">
                      <CategoryIcon size={14} />
                      {task.category}
                    </span>

                    <span
                      className={`task-status-badge ${
                        task.completed
                          ? 'completed'
                          : 'pending'
                      }`}
                    >
                      {task.completed
                        ? 'Completada'
                        : 'Pendiente'}
                    </span>
                  </div>
                </Link>

                <div className="task-actions">
                  <button
                    type="button"
                    className="task-delete-button"
                    aria-label={`Eliminar ${task.title}`}
                    title="Eliminar tarea"
                    onClick={() => setTaskToDelete(task)}
                  >
                    <Trash2 size={19} />
                  </button>

                  <Link
                    to={`/tareas/${task.id}`}
                    className="task-details-button"
                    aria-label={`Ver detalles de ${task.title}`}
                    title="Ver detalles"
                  >
                    <ChevronRight size={21} />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="tasks-empty-state">
          <div className="tasks-empty-icon">
            <ClipboardList size={34} />
          </div>

          <h2>
            {tasks.length === 0
              ? 'Aún no tienes tareas'
              : 'No encontramos tareas'}
          </h2>

          <p>
            {tasks.length === 0
              ? 'Agrega una nueva tarea para comenzar a organizar tus actividades.'
              : 'No existen tareas que coincidan con los filtros seleccionados.'}
          </p>

          {tasks.length === 0 ? (
            <Link
              to="/tareas/nueva"
              className="tasks-primary-button"
            >
              <Plus size={18} />
              Crear primera tarea
            </Link>
          ) : (
            <button
              type="button"
              className="tasks-primary-button"
              onClick={resetFilters}
            >
              Limpiar filtros
            </button>
          )}
        </div>
      )}

      {/* Modal de registro */}

      {showAddModal && (
        <AddTask
          addTask={handleAddTask}
          onClose={closeAddModal}
        />
      )}

      {/* Modal de eliminación */}

      {taskToDelete && (
        <DeleteTaskModal
          task={taskToDelete}
          onClose={() => setTaskToDelete(null)}
          onConfirm={handleDeleteTask}
        />
      )}
    </section>
  )
}

export default Tasks