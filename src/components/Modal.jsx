import { useEffect, useRef, useId } from 'react'
import { X } from 'lucide-react'

import '../styles/modal.css'

function Modal({ title, children, onClose, wide = false }) {
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow

    dialog.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className={`modal-dialog ${wide ? 'modal-wide' : ''}`}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="modal-panel">
        <header className="modal-header">
          <h2 id={titleId}>{title}</h2>

          <button
            type="button"
            className="modal-close"
            aria-label="Cerrar ventana"
            onClick={onClose}
          >
            <X size={21} />
          </button>
        </header>

        <div className="modal-body">
          {children}
        </div>
      </div>
    </dialog>
  )
}

export default Modal