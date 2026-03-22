import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../store';
import SignupForm from '../components/auth/SignupForm';
import './LoginPage.css';

export default function SignupPage() {
  const token = useAppSelector((state) => state.auth.token);

  if (token) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="auth-page">
      <SignupForm />
    </div>
  );
}
