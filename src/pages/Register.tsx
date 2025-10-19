import AuthForm from '../components/AuthForm';

const Register = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <div className="text-center max-w-md mb-5">
        <h1 className="text-3xl font-bold text-gray-800">Join TaskMate</h1>
        <p className="mt-2 text-gray-600">Create your account to get started</p>
      </div>
      <AuthForm isRegistered={false} />
    </div>
  );
};

export default Register;
