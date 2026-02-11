import React from 'react'
import '../sec/modal.css'

type Props = {
  isOpen: boolean
  title: string
  message: string
  onConfirm: () => void
  onCancel: () => void
  confirmText?: string
  cancelText?: string
  danger?: boolean
}

const ConfirmModal: React.FC<Props> = ({ 
  isOpen, 
  title, 
  message, 
  onConfirm, 
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  danger = false
}) => {
  if (!isOpen) return null

  return (
    <>
      <div className="modal-overlay" onClick={onCancel} />
      <div className="modal-container confirm-modal" role="alertdialog" aria-labelledby="confirm-title" aria-modal="true">
        <div className="modal-header">
          <h2 id="confirm-title">{title}</h2>
        </div>

        <div className="modal-body">
          <p style={{ fontSize: '0.95rem', color: '#64748b', lineHeight: 1.6 }}>{message}</p>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onCancel}>{cancelText}</button>
          <button 
            className={danger ? 'btn-danger' : 'btn-primary'} 
            onClick={() => {
              onConfirm()
              onCancel()
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </>
  )
}

export default ConfirmModal
