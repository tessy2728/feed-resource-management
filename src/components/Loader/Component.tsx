import React from 'react';
import { MainContainer } from './Styles';

const Loader = () => {
    return (
        <MainContainer>
            <div className="container">
                <svg className="loader" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 340">
                    <circle cx="170" cy="170" r="160" stroke="#121212" />
                    <circle cx="170" cy="170" r="135" stroke="#61DAFB" />
                    <circle cx="170" cy="170" r="110" stroke="#121212" />
                    <circle cx="170" cy="170" r="85" stroke="#61DAFB" />
                </svg>
            </div>
        </MainContainer>
    );
};

export default Loader;
