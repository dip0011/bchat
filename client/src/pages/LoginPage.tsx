import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../store';
import LoginForm from '../components/auth/LoginForm';
import './LoginPage.css';

export default function LoginPage() {
  const token = useAppSelector((state) => state.auth.token);

  if (token) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="auth-page">
      <LoginForm />
    </div>
  );
}
