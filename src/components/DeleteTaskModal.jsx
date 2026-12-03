import { Trash2 } from 'lucide-react'
import Modal from './Modal'

function DeleteTaskModal({ task, onClose, onConfirm }) {
  return (
    <Modal title="Eliminar tarea" onClose={onClose}>
      <div className="delete-modal-content">
        <div className="delete-modal-icon">
          <Trash2 size={30} />
        </div>

        <h3>¿Deseas eliminar esta tarea?</h3>

        <p>
          La tarea <strong>«{task.title}»</strong> será
          eliminada permanentemente.
        </p>

        <p>Esta acción no se puede deshacer.</p>
      </div>

      <div className="modal-actions">
        <button
          type="button"
          className="modal-cancel-button"
          onClick={onClose}
        >
          Cancelar
        </button>

        <button
          type="button"
          className="modal-danger-button"
          onClick={() => onConfirm(task.id)}
        >
          <Trash2 size={17} />
          Eliminar
        </button>
      </div>
    </Modal>
  )
}

export default DeleteTaskModal