import { Routes, Route } from 'react-router';
import { PrivateRoute } from './PrivateRoute';
import { PublicRoute } from './PublicRoute';

import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';

const privateRoutes = [
  {
    path: '/',
    element: <Home />,
  },
  // add more private routes here as app grows
];

const publicRoutes = [
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
];

// combine all routes in one place for easier management
export const AllRoutes = () => (
  <Routes>
    {privateRoutes.map((r) => (
      <Route key={r.path} path={r.path} element={<PrivateRoute>{r.element}</PrivateRoute>} />
    ))}

    {publicRoutes.map((r) => (
      <Route key={r.path} path={r.path} element={<PublicRoute>{r.element}</PublicRoute>} />
    ))}
    <Route path="*" element={<NotFound />} />
  </Routes>
);
