import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import Services from './pages/Services';
import Home from './pages/Home';
import ProtectedRoutes from './components/ProtectedRoutes';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoutes><Dashboard /></ProtectedRoutes>} />
          <Route path="/services" element={<ProtectedRoutes><Services /></ProtectedRoutes>} />
          <Route path="/settings" element={<ProtectedRoutes><Settings /></ProtectedRoutes>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
