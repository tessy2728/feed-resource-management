import React from "react";
// javascript plugin used to create scrollbars on windows
import PerfectScrollbar from "perfect-scrollbar";
// reactstrap components
import { Route, Switch, Redirect } from "react-router-dom";
// core components
import DemoNavbar from "../../components/Navbars/DemoNavbar";
import Footer from "../../components/Footer/Footer";
import Sidebar from "../../components/Sidebar/Sidebar";
import routes from "../../routes";
var ps;
type DashboardState = {
  backgroundColor: string
};
class Dashboard extends React.Component<{}, DashboardState> {
  state = {
    backgroundColor: "blue"
  };
  mainPanel: React.RefObject<HTMLInputElement> = React.createRef();
  componentDidMount() {
    if (navigator.platform.indexOf("Win") > -1) {
      //Todo
      // ps = new PerfectScrollbar(this.mainPanel.current);
      document.body.classList.toggle("perfect-scrollbar-on");
    }
  }
  componentWillUnmount() {
    if (navigator.platform.indexOf("Win") > -1) {
      ps.destroy();
      document.body.classList.toggle("perfect-scrollbar-on");
    }
  }
  componentDidUpdate(e) {
    //ToDo
    // if (e.history.action === "PUSH") {
    //   this.mainPanel.current.scrollTop = 0;
    //   document.scrollingElement.scrollTop = 0;
    // }
  }
  handleColorClick = color => {
    this.setState({ backgroundColor: color });
  };
  render() {
    return (
      <div className="wrapper">
        <Sidebar
          {...this.props}
          routes={routes}
          backgroundColor={this.state.backgroundColor}
        />
        <div className="main-panel" ref={this.mainPanel}>
          <DemoNavbar {...this.props} />
          <Switch>
            {routes.map((prop, key) => {
              return (
                <Route
                  path={prop.layout + prop.path}
                  component={prop.component}
                  key={key}
                />
              );
            })}
            <Redirect from="/admin" to="/admin/dashboard" />
          </Switch>
          <Footer fluid />
        </div>
      </div>
    );
  }
}
export default Dashboard;
