import { AuthProvider } from './context/AuthContext';
import { AllRoutes } from './routes/AllRoutes';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-pink-100">
      <AuthProvider>
        <AllRoutes />
      </AuthProvider>
    </div>
  );
}

export default App;
