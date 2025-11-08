import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import { useModal } from '../ModalContext/ModalContext';

export default function ProtectedNavLink({ to, children, className }) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { openModal } = useModal();

  const onClick = (e) => {
    e.preventDefault();
    if (isAuthenticated) {
      navigate(to);
    } else {
      openModal('auth');
    }
  };

  return (
    <NavLink
      to={to}
      className={className}
      onClick={onClick}
    >
      {children}
    </NavLink>
  );
}
