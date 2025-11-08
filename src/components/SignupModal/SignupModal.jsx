
import React, { useState } from 'react';
import Modal from '../Modal/Modal';
import { useModal } from '../../contexts/ModalContext';
import { useTranslation } from 'react-i18next';

import {
  getAuth,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup
} from 'firebase/auth';

export default function SignupModal() {
  const { t } = useTranslation();
  const { openModal, closeModal } = useModal();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const auth = getAuth();
  const googleProvider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();

  const handleEmailSignup = async () => {
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      await sendEmailVerification(userCred.user);
      closeModal();
      openModal('login');
    } catch (e) {
      alert(t('signup_error'));
    }
  };

  const oauthSignup = async (provider) => {
    try {
      await signInWithPopup(auth, provider);
      closeModal();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <Modal>
      <h2>{t('join_today', { appName: 'CodeLearn' })}</h2>
      <label>
        {t('full_name')}
        <input
          type="text"
          placeholder={t('your_full_name')}
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </label>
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
          placeholder={t('create_password')}
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
      </label>
      <button className="button get-started" onClick={handleEmailSignup}>
        {t('create_account')}
      </button>

      <div className="oauth-divider">{t('or_continue_with')}</div>
      <button className="oauth-btn" onClick={() => oauthSignup(googleProvider)}>
        Google
      </button>
      <button className="oauth-btn" onClick={() => oauthSignup(githubProvider)}>
        GitHub
      </button>

      <p className="switch-mode">
        {t('already_have_account')}{' '}
        <span onClick={() => openModal('login')} className="link">
          {t('sign_in')}
        </span>
      </p>
    </Modal>
  );
}
