import { useForm, type SubmitHandler } from 'react-hook-form';
import { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth';
import { auth, googleProvider } from '../utils/firebaseConfig';
import { Link, useNavigate } from 'react-router';
import { FcGoogle } from 'react-icons/fc';
// form data structure
type UserData = {
  email: string;
  password: string;
};

// component props
type AuthFormProps = {
  isRegistered: boolean;
};

// utility functions for conditional classes
const inputClasses = (isError: boolean) =>
  `w-full px-3 py-2 border rounded-lg outline-none
   focus:border-blue-500 focus:ring-2 focus:ring-blue-400
   ${isError ? 'border-red-500 focus:border-red-500 focus:ring-red-400' : 'border-gray-300'}`;

const helperTextClasses = (isError: boolean) =>
  `mt-1 text-sm ${isError ? 'text-red-500' : 'text-gray-500'}`;

// reusable form for both login and register pages
const AuthForm = (props: AuthFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<UserData>();
  const navigate = useNavigate();

  // state to toggle password visibility
  const [showPassword, setShowPassword] = useState(false);

  // Firebase automatically manages the session, no need to store token manually
  const onSubmit: SubmitHandler<UserData> = async ({ email, password }) => {
    try {
      if (props.isRegistered) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      navigate('/', {
        replace: true,
      }); // redirect to home after successful auth
    } catch (e: unknown) {
      // TODO: not sure if such error handling is correct, need to check
      void e;
      setError('root', {
        type: 'server',
        message: 'Authentication failed. Email/password is incorrect.',
      });
    }
  };

  const onGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/', {
        replace: true,
      });
    } catch (e) {
      void e;
      setError('root', {
        type: 'server',
        message: 'Google authentication failed.',
      });
    }
  };

  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-center text-gray-800">
        {props.isRegistered ? 'Login' : 'Register'}
      </h2>

      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            type="text" // changed from "email" to "text" to avoid default HTML5 validation
            className={inputClasses(!!errors.email)}
            placeholder="you@example.com"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^\S+@\S+$/i,
                message: 'Invalid email format',
              },
            })}
          />
          <p className={helperTextClasses(!!errors.email)}>
            {errors.email ? errors.email.message : 'Enter your email (e.g., user@example.com)'}
          </p>
        </div>

        <div>
          <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-700">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              className={inputClasses(!!errors.password)}
              placeholder={showPassword ? '1q2w3e4r' : '********'}
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute inset-y-0 right-3 cursor-pointer text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>
          <p className={helperTextClasses(!!errors.password)}>
            {errors.password ? errors.password.message : 'Password must be at least 6 characters'}
          </p>
        </div>

        <button
          type="submit"
          className="w-full py-2 font-semibold rounded-lg cursor-pointer text-white bg-blue-600 hover:bg-blue-700"
        >
          {props.isRegistered ? 'Login' : 'Register'}
        </button>
      </form>

      <div className="space-y-4">
        <div className="flex items-center">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-sm text-gray-500">or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <button
          type="button"
          onClick={onGoogleLogin}
          className="w-full flex items-center justify-center gap-2 py-2 font-semibold rounded-lg cursor-pointer border border-gray-300 hover:bg-gray-50 "
        >
          <FcGoogle size={20} />
          Continue with Google
        </button>
      </div>
      {errors.root && (
        <div className={`${helperTextClasses(true)} text-center mb-2`}>{errors.root.message}</div>
      )}
      <div className="text-center text-sm text-gray-600">
        {props.isRegistered ? (
          <>
            Don't have an account?{' '}
            <Link to="/register" className="font-medium text-blue-600 hover:underline">
              Register
            </Link>
          </>
        ) : (
          <>
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-blue-600 hover:underline">
              Login
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthForm;
