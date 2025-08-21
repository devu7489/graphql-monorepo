import logo from './logo.svg';
import './App.css';
import React, {useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { useSelector } from 'react-redux';
import withAuth from './components/withAuth'

const App = () => {

    const { isLoggedIn } = useSelector((state) => state.auth);
    const DashboardWithAuth = withAuth(Dashboard);

    return (
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<DashboardWithAuth />} />
            <Route path="/" element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} replace />} />
          </Routes>
        </Router>
    )
}

export default App;
