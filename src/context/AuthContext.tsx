import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../utils/firebaseConfig';

// context type, user - null or a Firebase User
type AuthContextType = {
  user: User | null;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  // loading to avoid flicker on reload, may be added in AuthContextType if needed elsewhere
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // do not render children until auth state is known to prevent flicker
  if (loading) {
    return null;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// don't want to split into separate file just for this hook, so disabling the rule
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
