import { Link } from 'react-router';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <h1 className="text-5xl font-bold text-gray-800 mb-4">404</h1>
      <p className="text-gray-600 mb-6">Page not found</p>
      <Link
        to="/"
        className="px-4 py-2 font-semibold rounded-lg cursor-pointer text-white bg-blue-600 hover:bg-blue-700"
      >
        Go back
      </Link>
    </div>
  );
};

export default NotFound;
