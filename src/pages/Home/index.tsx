import React from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
// core components
import Navbar from '../../components/Navbars/DemoNavbar';
import Sidebar from '../../components/Sidebar/Sidebar';
import routes from '../../router';
import { PrivateRoute } from '../../components/PrivateRoutes/privateRoute';

type DashboardState = {
    backgroundColor: string;
};
class Dashboard extends React.Component<{}, DashboardState> {
    state = {
        backgroundColor: 'blue',
    };
    mainPanel: React.RefObject<HTMLInputElement> = React.createRef();
    componentDidMount() {
        if (navigator.platform.indexOf('Win') > -1) {
            document.body.classList.toggle('perfect-scrollbar-on');
        }
    }

    handleColorClick = (color) => {
        this.setState({ backgroundColor: color });
    };
    render() {
        return (
            <div className="wrapper">
                <Sidebar {...this.props} routes={routes} backgroundColor="blue" />
                <div className="main-panel" ref={this.mainPanel}>
                    <Navbar />
                    <Switch>
                        {routes.map((prop, key) => {
                            // return <Route path={prop.layout + prop.path} component={prop.component} key={key} />;
                            return (
                                <PrivateRoute
                                    path={prop.layout + prop.path}
                                    component={prop.component}
                                    roles={prop.role}
                                    key={key}
                                />
                            );
                        })}
                        <Redirect from="/home" to="/home/user-page" />
                    </Switch>

                    {/* <Footer fluid /> */}
                </div>
            </div>
        );
    }

}
export default Dashboard;
