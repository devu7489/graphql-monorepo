
import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';
import { fetchDashboardData } from '../features/dashboard/dashboardSlice';

const Dashboard = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { token } = useSelector((state) => state.auth);
    const { data, isLoading, error } = useSelector((state) => state.dashboard);

    useEffect(() => {
       if (!token) {
         navigate('/login', { replace: true });
       } else {
         dispatch(fetchDashboardData(token));
       }
    }, [token, dispatch, navigate]);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login', { replace: true });
    };

  return (
    <div>
      <h2>Dashboard</h2>
      {isLoading && <p>Loading data from GraphQL...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {data && (
              <div>
                <h3>GraphQL Dashboard Data:</h3>
                {JSON.stringify(data)}
              </div>
            )}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Dashboard;
