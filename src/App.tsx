import React, { Component } from 'react';
import './App.scss';
import { BrowserRouter, Router } from 'react-router-dom';
import Routes from './Routes';
import {history} from './core/helpers/history';

class App extends Component {
    render() {
        return (
            <Router history={history}>
                <Routes />
            </Router>
        );
    }
}

export default App;
