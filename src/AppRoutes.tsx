import { Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './layouts/Home';
import BlogList from './features/blog/BlogList';
import BlogDetails from './features/blog/BlogDetails';
import GameList from './features/game/GameList';
import GameDetails from './features/game/GameDetails';
import Login from './features/login/Login';
import Register from './features/register/Register';
import ProtectedRoute from './layouts/ProtectedRoute';

export const AppRoutes = (
  <>
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route
        path="blogs"
        element={
          <ProtectedRoute>
            <BlogList />
          </ProtectedRoute>
        }
      />
      <Route
        path="blogs/:id"
        element={
          <ProtectedRoute>
            <BlogDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="games"
        element={
          <ProtectedRoute>
            <GameList />
          </ProtectedRoute>
        }
      />
      <Route
        path="games/:id"
        element={
          <ProtectedRoute>
            <GameDetails />
          </ProtectedRoute>
        }
      />
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
    </Route>
  </>
);
