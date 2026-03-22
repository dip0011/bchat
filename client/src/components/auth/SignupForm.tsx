import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import { signupThunk, clearAuthError } from '../../store/authSlice';
import './SignupForm.css';

export default function SignupForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { status, error } = useAppSelector((state) => state.auth);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = await dispatch(signupThunk({ firstName, lastName, email, password }));
    if (signupThunk.fulfilled.match(result)) {
      navigate('/');
    }
  };

  const clearError = () => dispatch(clearAuthError());

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="auth-logo">
        <div className="auth-logo-icon">B</div>
        <h1 className="auth-logo-text">BChat</h1>
      </div>
      <h2 className="auth-title">Create account</h2>
      <p className="auth-subtitle">Join BChat today</p>

      {error && <div className="auth-error">{error}</div>}

      <div className="auth-row">
        <div className="auth-field">
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            type="text"
            value={firstName}
            onChange={(e) => { setFirstName(e.target.value); clearError(); }}
            placeholder="First name"
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            type="text"
            value={lastName}
            onChange={(e) => { setLastName(e.target.value); clearError(); }}
            placeholder="Last name"
            required
          />
        </div>
      </div>

      <div className="auth-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); clearError(); }}
          placeholder="Enter your email"
          required
        />
      </div>

      <div className="auth-field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => { setPassword(e.target.value); clearError(); }}
          placeholder="At least 6 characters"
          required
          minLength={6}
        />
      </div>

      <button className="auth-button" type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Creating account...' : 'Sign Up'}
      </button>

      <p className="auth-link">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </form>
  );
}
