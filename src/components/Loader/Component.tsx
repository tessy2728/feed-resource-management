import React from 'react';
import { MainContainer } from './Styles';
import { useSelector } from 'react-redux';
import { DefaultStore } from '../../core/model/store.model';

const Loader = () => {
    return (
        <MainContainer>
            <div id="fury-splash-screen">
                <div className="wrapper-loader">
                    <div className="ball-scale-multiple">
                        <div></div>
                        <div></div>
                        <div></div>
                    </div>
                </div>
            </div>
        </MainContainer>
    );
};

export default React.memo(Loader);
