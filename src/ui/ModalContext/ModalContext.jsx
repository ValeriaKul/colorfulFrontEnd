import React, { createContext, useContext, useState } from "react";

const ModalContext = createContext({
  modals: {},
  openModal: (_name) => {},
  closeModal: (_name) => {},
});

export function ModalProvider({ children }) {
  const [modals, setModals] = useState({});

  const openModal = (name) =>
    setModals((prev) => ({ ...prev, [name]: true }));
  const closeModal = (name) =>
    setModals((prev) => ({ ...prev, [name]: false }));

  return (
    <ModalContext.Provider value={{ modals, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  return useContext(ModalContext);
}
