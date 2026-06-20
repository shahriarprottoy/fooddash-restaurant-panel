import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import IncomingOrders from './pages/IncomingOrders';
import ActiveOrders from './pages/ActiveOrders';
import Menu from './pages/Menu';
import Settings from './pages/Settings';

const isAuthenticated = () => !!localStorage.getItem('restaurant_token');

const ProtectedRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/incoming" element={<ProtectedRoute><IncomingOrders /></ProtectedRoute>} />
        <Route path="/active" element={<ProtectedRoute><ActiveOrders /></ProtectedRoute>} />
        <Route path="/menu" element={<ProtectedRoute><Menu /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;