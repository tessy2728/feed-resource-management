import React, { Suspense, lazy, useEffect, useCallback } from 'react';
import { withRouter, Switch, Route, Redirect } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useSelector, useDispatch } from 'react-redux';
import { DefaultStore } from './core/model/store.model';
import * as actions from './store/actions/index';

const waitFor = (Tag) => (props) => <Tag {...props} />;
const Login = lazy(() => import('./pages/Login/index'));
const Home = lazy(() => import('./pages/Home'));

const Routes = (props) => {
    const dispatch = useDispatch();
    const isLoggedInCheck = useCallback(() => () => dispatch(actions.authCheckState()), [dispatch]);

    useEffect(() => {
        isLoggedInCheck();
      }, [isLoggedInCheck]);

    const  isSignedIn  = useSelector((state: DefaultStore) => state.auth.token !== null);
    const { location } = props;
    const listofPages = ['/', '/login'];
    if (listofPages.indexOf(location.pathname) > -1) {
        return (
            <Suspense fallback={<div>Loading</div>}>
                <Switch location={location}>
                    <Route path="/" component={waitFor(Login)} />
                    <Route path="/login" component={waitFor(Login)} />
                </Switch>
            </Suspense>
        );
    }
    return (
        <Suspense fallback={<div>Loading</div>}>
            <Switch location={location}>
                <PrivateRoute path="/home" component={waitFor(Home)} access={isSignedIn} />
            </Switch>
        </Suspense>
    );
};

const PrivateRoute = ({ component: Component, access, ...rest }) => (
    <Route
        {...rest}
        render={(props) => (access === true ? <Component {...props} /> : <Redirect to="/login" />)}
    />
);



Routes.propTypes = {
    location: PropTypes.object,
};
export default withRouter(Routes);
