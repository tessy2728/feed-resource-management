import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useHistory } from "react-router-dom";

import { signIn } from '../../slices/userSlice';
import { DefaultStore } from '../../core/model/store.model';
import { FormGroup, MainContainer, ImageContaner } from './LoginStyle';
import avatar from './../../assets/Avatar.png';

const LoginComponent = () => {
    const dispatch = useDispatch();
    const history = useHistory();
    const { isSignedIn } = useSelector((state: DefaultStore) => state.user);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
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

    return (
        <MainContainer>
            <FormGroup>
                <form className="login-form" onSubmit={onSubmit}>
                    <ImageContaner>
                        <img src={avatar} alt="Avatar" className="avatar"></img>
                    </ImageContaner>
                    <input
                        autoFocus
                        type="email"
                        placeholder="Enter email"
                        name="email"
                        value={email}
                        onChange={onChange}
                    />
                    <input
                        type="password"
                        placeholder="Enter password"
                        name="password"
                        value={password}
                        onChange={onChange}
                    />
                    <button type="submit" disabled={!email || !password}>Sign in</button>
                </form>
            </FormGroup>
        </MainContainer>
    );
};

export default LoginComponent;
