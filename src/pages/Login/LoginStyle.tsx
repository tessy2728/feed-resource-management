// import React from 'react';
import styled from 'styled-components';

export const FormGroup = styled.div`
    height: 100%;
    padding-top: 200px;
    /* min-height:inherit */
    /* padding: 20px; */
    .login-form {
        max-width: 400px;
        margin: 0 auto;
        padding: 30px;
        background: #f2f2f2;
    }
    .login-form h1 {
        text-align: center;
        margin: 0 0 10px 0;
    }
    .login-form input {
        box-sizing: border-box;
        width: 100%;
        margin-top: 10px;
        padding: 10px;
    }
    .login-form button {
        border: 0;
        background: #4367c4;
        color: #fff;
        width: 100%;
        margin-top: 10px;
        padding: 10px;
        cursor: pointer;
        &[disabled] {
            cursor: auto;
            background: #4367c494;
        }
    }
    .imgContainer {
        text-align: center;
        /* margin: 24px 0 12px 0; */
        position: relative;
    }

    .imgContainer img {
        width: 40%;
        border-radius: 50%;
    }
`;
export const ImageContaner = styled.div`
    text-align: center;
    /* margin: 24px 0 12px 0; */
    position: relative;
    img {
        width: 40%;
        border-radius: 50%;
    }
`;
export const MainContainer = styled.div`
    min-height: 100vh;
`;
