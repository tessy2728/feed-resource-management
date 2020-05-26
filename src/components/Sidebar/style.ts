// import React from 'react';
import styled from 'styled-components';

export const MainContainer = styled.div`
    font-family: 'Muli', sans-serif;
    .sidebar-custom {
    }
    .header-top-section {
        background-color: #192d3e;
        padding-bottom: 4.75rem;
        margin-bottom: 3rem;
    }
    .center-container {
    }
    .name-container {
        color: #fff;
        font-size: 14px;
        font-weight: 500;
        text-align: center;
    }
    .email-container {
        margin-top: 1rem;
        color: #5f6d79;
        font-size: 14px;
        font-weight: 400;
        text-align: center;
    }
    .main-container {
        position: relative;
        z-index: 1500;
    }
    .image-container {
        display: flex;
        justify-content: center;
        margin-top: 1rem;
        background: #121212;
        position: absolute;
        top: 15%;
        right: 35%;
        height: 80px;
        width: 80px;
        padding: 8px;
        border-radius: 50%;
        box-sizing: content-box;
        img {
            /* display: block;
            height: 72px;
            width: 72px; */
            border-radius: 50%;
        }
    }
    .content-container {
        margin-top: 1rem;
    }
    .nav-link active {
        margin: 0px;
    }
    .group-icon {
        background-color: white;
        border-radius: 50%;
        position: absolute;
        top: 33%;
        left: 9%;
    }
    .logo {
        padding-left: 65px;
    }
    .dehaze-icon {
        color: #fff;
        position: absolute;
        top: 22%;
        right: 2%;
        font-size: 2.5em;
        cursor: pointer;
        padding: 8px;
        border-radius: 50%;
        &:hover {
            background-color: rgba(255, 255, 255, 0.08);
        }
    }
`;
