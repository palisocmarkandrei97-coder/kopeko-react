import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import MenuCategory from './pages/MenuCategory';
import ItemDetail from './pages/ItemDetail';
import Contact from './pages/Contact';
import Reservation from './pages/Reservation';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import { useAuth } from './utils/auth';

function ProtectedRoute({ children }) {
  const auth = useAuth();
  if (!auth.user) {
    // redirect to login but preserve intended path
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  const navigate = useNavigate();

  return (
    <div>
      <Header />

      <main className="container mt-4 mb-5">
        <Routes>
          <Route path="/" element={<Home onOrder={() => navigate('/menu/coffee')} />} />
          <Route path="about" element={<About />} />

          <Route path="menu" element={<Menu />} >
            <Route index element={<p>Select a category to view items.</p>} />
            <Route path=":category" element={<MenuCategory />} />
            <Route path=":category/:id" element={<ItemDetail />} />
          </Route>

          <Route path="contact" element={<Contact />} />

          <Route path="reservation" element={<Reservation />} />

          <Route path="login" element={<Login />} />

          <Route path="dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;

