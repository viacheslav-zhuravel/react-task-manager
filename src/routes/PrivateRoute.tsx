import { Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

// restrict access to private routes (home, etc.) for unauthenticated users
export const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // render navbar for all private routes
  return (
    <>
      <Navbar />
      {children}
    </>
  );
};
