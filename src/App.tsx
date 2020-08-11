import React, { Component } from 'react';
import './App.scss';
import { BrowserRouter, Router } from 'react-router-dom';
import Routes from './Routes';
import {history} from './core/helpers/history';
import SnackbarNotification from './components/SnackbarNotification';

class App extends Component {
    render() {
        return (
            <Router history={history}>
                <SnackbarNotification />
                <Routes />
            </Router>
        );
    }
}

export default App;
