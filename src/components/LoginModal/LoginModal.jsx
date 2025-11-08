
import React, { useState } from 'react';
import Modal from '../Modal/Modal';
import { useModal } from '../../contexts/ModalContext';
import { useTranslation } from 'react-i18next';

import {
  getAuth,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup
} from 'firebase/auth';

export default function LoginModal() {
  const { t } = useTranslation();
  const { openModal, closeModal } = useModal();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const auth = getAuth();
  const googleProvider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();

  const handleEmailLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      closeModal();
    } catch (e) {
      alert(t('login_error')); // ключи в i18n: login_error
    }
  };

  const oauthLogin = async (provider) => {
    try {
      await signInWithPopup(auth, provider);
      closeModal();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <Modal>
      <h2>{t('welcome_back', { appName: 'CodeLearn' })}</h2>
      <label>
        {t('email')}
        <input
          type="email"
          placeholder={t('your_email')}
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </label>
      <label>
        {t('password')}
        <input
          type="password"
          placeholder={t('enter_password')}
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
      </label>
      <button className="button get-started" onClick={handleEmailLogin}>
        {t('sign_in')}
      </button>

      <div className="oauth-divider">{t('or_continue_with')}</div>
      <button className="oauth-btn" onClick={() => oauthLogin(googleProvider)}>
        Google
      </button>
      <button className="oauth-btn" onClick={() => oauthLogin(githubProvider)}>
        GitHub
      </button>

      <p className="switch-mode">
        {t('no_account')}{' '}
        <span onClick={() => openModal('signup')} className="link">
          {t('sign_up')}
        </span>
      </p>
    </Modal>
  );
}
