
import React, { createContext, useContext, useState } from 'react';
import LoginModal from '../components/LoginModal/LoginModal';
import SignupModal from '../components/SignupModal/SignupModal';

const ModalContext = createContext({
  openModal: (type) => {},
  closeModal: () => {},
});

export function ModalProvider({ children }) {
  const [modalType, setModalType] = useState(null); 

  const openModal = (type) => setModalType(type);
  const closeModal = () => setModalType(null);

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      {modalType === 'login' && <LoginModal />}
      {modalType === 'signup' && <SignupModal />}
    </ModalContext.Provider>
  );
}

export const useModal = () => useContext(ModalContext);
