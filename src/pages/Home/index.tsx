import React from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
// core components
import Navbar from '../../components/Navbars/DemoNavbar';
import Sidebar from '../../components/Sidebar/Sidebar';
import routes from '../../router';
import { PrivateRoute } from '../../components/PrivateRoutes/privateRoute';

type DashboardState = {
    backgroundColor: string;
    sidebar: boolean;
};
class Dashboard extends React.Component<{}, DashboardState> {
    state = {
        backgroundColor: 'blue',
        sidebar: true,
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
    handleClick = () => {
        this.setState((prevState) => ({
            sidebar: !prevState.sidebar,
        }));
    };
    render() {
        return (
            <div className="wrapper">
                <Sidebar {...this.props} routes={routes} backgroundColor="blue" show={this.state.sidebar} />
                <div className={this.state.sidebar ? 'main-panel' : 'main-panel main-panel-full'} ref={this.mainPanel}>
                    <Navbar handleClick={this.handleClick}></Navbar>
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
                        <Redirect from="/home" to="/home/dashboard" />
                    </Switch>

                    {/* <Footer fluid /> */}
                </div>
            </div>
        );
    }
}
export default Dashboard;
