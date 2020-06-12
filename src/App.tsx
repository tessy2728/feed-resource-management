import React, { Component } from 'react';
import './App.scss';
import { BrowserRouter } from 'react-router-dom';
import Routes from './Routes';
import SnackbarNotification from './components/SnackbarNotification';

class App extends Component {
    render() {
        return (
            <BrowserRouter>
                <SnackbarNotification />
                <Routes />
            </BrowserRouter>
        );
    }
}

export default App;
