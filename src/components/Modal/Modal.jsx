
import React from 'react';
import { useModal } from '../../contexts/ModalContext';
import './_Modal.scss';

export default function Modal({ children }) {
  const { closeModal } = useModal();
  return (
    <div className="modal-overlay">
      <div className="modal-window">
        <button className="modal-close" onClick={closeModal}>×</button>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
