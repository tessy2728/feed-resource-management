/*eslint-disable*/
import React from "react";
import { NavLink } from "react-router-dom";
import { Nav } from "reactstrap";
// javascript plugin used to create scrollbars on windows
import PerfectScrollbar from "perfect-scrollbar";
import logo from "../../logo-white.svg";
const Sidebar = (props) => {
  // constructor(p) {
  //   super(p);
  //   this.props = {...p}
  //   this.activeRoute.bind(this);
  // }
  // verifies if routeName is the one active (in browser input)
  function activeRoute(routeName) {
    return props.location.pathname.indexOf(routeName) > -1 ? "active" : "";
  }

  const handleClick = () => {
    window.open('http://api.feed.qburst.build/api/v1/sso/auth/login?service=invoiceGenerator');
  }
  return <div className="sidebar" data-color={props.backgroundColor}>
    <div className="logo">
      <a
        className="simple-text logo-normal"
        onClick={handleClick}
      >
        FEED Portal
          </a>
    </div>
    <div className="sidebar-wrapper">
      <Nav>
        {props.routes.map((prop, key) => {
          if (prop.redirect) return null;
          return (
            <li
              className={
                activeRoute(prop.layout + prop.path) +
                (prop.pro ? " active active-pro" : "")
              }
              key={key}
            >
              <NavLink
                to={prop.layout + prop.path}
                className="nav-link"
                activeClassName="active"
              >
                <i className={"now-ui-icons " + prop.icon} />
                <p>{prop.name}</p>
              </NavLink>
            </li>
          );
        })}
      </Nav>
    </div>
  </div>
}
export default Sidebar;
