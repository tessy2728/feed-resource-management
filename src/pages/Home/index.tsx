import React from "react";
// core components
import DemoNavbar from "../../components/Navbars/DemoNavbar";
import Footer from "../../components/Footer/Footer";
import Sidebar from "../../components/Sidebar/Sidebar";
import routes from "../../router";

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
      document.body.classList.toggle("perfect-scrollbar-on");
    }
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
          <Footer fluid />
        </div>
      </div>
    );
  }
}
export default Dashboard;
