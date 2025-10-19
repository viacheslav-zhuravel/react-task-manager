import AuthForm from '../components/AuthForm';

const Login = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <div className="text-center max-w-md mb-5">
        <h1 className="text-3xl font-bold text-gray-800">Welcome back!</h1>
        <p className="mt-2 text-gray-600">Log in to continue to your tasks</p>
      </div>
      <AuthForm isRegistered={true} />
    </div>
  );
};

export default Login;
