import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';

import { signIn } from '../../slices/userSlice';
import { DefaultStore } from '../../core/model/store.model';
import qbLogo from '../../assets/img/qburst-logo.png';
import classes from './LoginStyles.module.scss';
import fetchAPI from '../../core/interceptor/index';

const LoginComponent = () => {
    const dispatch = useDispatch();
    const history = useHistory();
    const location = useLocation();
    const { isSignedIn } = useSelector((state: DefaultStore) => state.user);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        if (location.search) {
            const request = fetchAPI('sso/auth/verify/' + location.search, null);
        }
        if (isSignedIn) {
            setPassword('');
            history.push('/home');
        }
    }, [isSignedIn, history, dispatch]);

    const onChange = (e) => {
        const { name, value } = e.target;
        if (name === 'email') {
            setEmail(value);
        } else if (name === 'password') {
            setPassword(value);
        }
    };

    const onSubmit = (e) => {
        e.preventDefault();
        dispatch(signIn({ username: email, password }));
    };

    // http://api.feed.qburst.build/api/v1/sso/auth/login?service=feedCentralApp
    const handleClick = () => {
        window.location.href = 'http://api.feed.qburst.build/api/v1/sso/auth/login?service=feedCentralApp';
    };

    const btnClasses = [classes.loginBtngoogle, classes.loginBtn];

    return (
        <div className={classes.login}>
            <div className={classes.loginContainer}>
                <div className={classes.loginqblogo}>
                    <img src={qbLogo} alt="Qburst Logo"></img>
                </div>
                <div className={classes.heading}>Feed Internal Portal</div>
                <div style={{ paddingTop: '40px' }}>
                    <button type="button" className={btnClasses.join(' ')} id="googleBtn" onClick={handleClick}>
                        Login with Google
                    </button>
                </div>
            </div>
        </div>
    );
};

export default (LoginComponent);
