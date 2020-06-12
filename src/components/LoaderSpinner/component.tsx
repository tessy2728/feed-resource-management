import React from 'react';
import { MainContainer } from './styles'
import { useSelector } from 'react-redux';
import { DefaultStore } from '../../core/model/store.model';

const Loader = ({show}) => {
    const loading = useSelector((state: DefaultStore) => state.auth.loading);
    if (!loading && !show) {
        return null;
    }
    return (
        <MainContainer>
            <div className="spinner-container">
                <svg className="spinner-loader" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 340">
                    <circle cx="170" cy="170" r="160" stroke="#172B3B" />
                    <circle cx="170" cy="170" r="135" stroke="#3276B1" />
                    <circle cx="170" cy="170" r="110" stroke="#172B3B" />
                    <circle cx="170" cy="170" r="85" stroke="#3276B1" />
                </svg>
            </div>
        </MainContainer>
    );
};

export default React.memo(Loader);
