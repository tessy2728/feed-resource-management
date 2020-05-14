import React from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
// core components
import DemoNavbar from '../../components/Navbars/DemoNavbar';
import Footer from '../../components/Footer/Footer';
import Sidebar from '../../components/Sidebar/Sidebar';
import routes from '../../router';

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
                <Sidebar {...this.props} routes={routes} backgroundColor={this.state.backgroundColor} />
                <div className="main-panel" ref={this.mainPanel}>
                    {/* <DemoNavbar {...this.props} /> */}
                    <Switch>
                        {routes.map((prop, key) => {
                            return <Route path={prop.layout + prop.path} component={prop.component} key={key} />;
                        })}
                        <Redirect from="/admin" to="/admin/dashboard" />
                    </Switch>

                    {/* <Footer fluid /> */}
                </div>
            </div>
        );
    }
}
export default Dashboard;
