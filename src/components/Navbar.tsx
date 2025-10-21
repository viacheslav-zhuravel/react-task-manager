import { Link, useNavigate } from 'react-router';
import { signOut } from 'firebase/auth';
import { auth } from '../utils/firebaseConfig';
import { useAuth } from '../context/AuthContext';

// Navbar component with logout functionality, rendered only for private routes
const Navbar = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login', {
        replace: true,
      });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <nav className="bg-gray-200 bg-opacity-80 text-black px-10 py-4 flex justify-between items-center shadow">
      <div className="flex space-x-10">
        <Link to="#">Add task</Link>
        <Link to="/">All tasks</Link>
        <Link to="#">Settings</Link>
      </div>
      {user && (
        <div className="flex items-center">
          <span className="text-lg font-bold">Hello, {user.displayName ?? user.email}</span>
        </div>
      )}
      <button
        onClick={handleLogout}
        className="px-4 py-2 font-semibold rounded-lg cursor-pointer text-white bg-blue-600 hover:bg-blue-700"
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
