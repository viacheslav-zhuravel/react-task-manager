import { Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

// restrict access to public routes (login, register) for authenticated users
export const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
