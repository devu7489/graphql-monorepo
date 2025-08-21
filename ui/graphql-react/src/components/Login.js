import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { authLogin } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isLoading, error, isLoggedIn } = useSelector((state) => state.auth);

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        if (isLoggedIn) {
          navigate('/dashboard');
        }
    }, [isLoggedIn, navigate]);


    const handleSubmit = async (e) => {
        e.preventDefault();
        await dispatch(authLogin({username, password}));
    };

    return (
        <div>
            <h2>Login Page</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)}/>
                <br/>
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <br/>
                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default Login;