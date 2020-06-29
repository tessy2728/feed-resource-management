import React, { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';

import { DefaultStore } from '../../core/model/store.model';
import qbLogo from '../../assets/img/qb_logo.png';
import googleLogo from '../../assets/img/google_signin.png';
import classes from './LoginStyles.module.scss';
import { signIn } from '../../slices/authSlice';

const LoginComponent = () => {
    const history = useHistory();
    const location = useLocation();
    const dispatch = useDispatch();

    const  {isSignedIn}  = useSelector((state: DefaultStore) => state.auth);

    const onVerify = useCallback(() => dispatch(signIn('sso/auth/verify/' + location.search)), [dispatch]);


    useEffect(() => {
        if (location.search) {
            onVerify();
        }
        if (isSignedIn) {
            history.push('/home');
        };
    }, []);

    const handleClick = () => {
        window.location.href = 'http://api.feed.qburst.build/api/v1/sso/auth/login?service=feedCentralAppLocal';
    };

    return (
        <div>
            <div className={classes.parentContainer}></div>
            <div className={classes.logoContainer}>
                <img src={qbLogo} alt="QBurst Logo" />
            </div>
            <div className={classes.content}>
                <div className={[classes.item, classes.titleContainer].join(' ')}>FEED Resource Portal</div>
                <div className={[classes.item, classes.loginContainer].join(' ')}>
                    <div className={[classes.login, classes.shadow].join(' ')}>
                        <div className={[classes.loginBt, classes.shadow].join(' ')} onClick={handleClick}>
                            <img src={googleLogo} alt="Google Logo" />
                            <span>Sign in with Google</span>
                        </div>
                    </div>
                </div>
            </div>
            {/* <div >
                Copyright @QBurst
            </div> */}
        </div>
    );
};

export default LoginComponent;
