// src/ui/ProtectedButton/ProtectedButton.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useModal } from "../ModalContext/ModalContext";
import "./_ProtectedButton.scss";

export default function ProtectedButton({ to, children, className }) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { openModal } = useModal();

  const handleClick = () => {
    if (isAuthenticated) {
      navigate(to);
    } else {
      openModal("auth");
    }
  };

  return (
    <button className={className} onClick={handleClick}>
      {children}
    </button>
  );
}
