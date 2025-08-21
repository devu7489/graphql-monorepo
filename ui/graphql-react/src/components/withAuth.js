import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const withAuth = (Component) => {

    return (props) => {
        const {isLoggedIn, token} = useSelector((state) => state.auth);
        const navigate = useNavigate();

        useEffect(() => {
            console.log('isLoggedIn  :::::::::::::::: '+isLoggedIn)
            if(!isLoggedIn) {
                navigate('/login')
            }
        }, [isLoggedIn, navigate]);

        return isLoggedIn ? <Component {...props}/> : null
    }
}

export default withAuth;