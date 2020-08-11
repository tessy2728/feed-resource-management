import React from 'react';
import { Route, Redirect } from 'react-router-dom';


export const PrivateRoute = ({ component: Component, roles, ...rest }) => (
    <Route {...rest} render={props => {
        const profileData = JSON.parse(localStorage.getItem('Feed_portal') || '{}');
        const currentUser = profileData.role;
        if (!currentUser) {
            // not logged in so redirect to login page with the return url
            // return <Redirect to={{ pathname: '/login'}} />
        }

        // check if route is restricted by role
        if (roles && currentUser && roles.indexOf(currentUser) === -1) {
            // role not authorised so redirect to home page
            return <Redirect to="/home" />
        }

        // authorised so return component
        return <Component {...props} />
    }} />
)