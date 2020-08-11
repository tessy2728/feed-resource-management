/*eslint-disable*/
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Nav } from 'reactstrap';
// javascript plugin used to create scrollbars on windows
import PerfectScrollbar from 'perfect-scrollbar';
import logo from '../../logo-white.svg';
import { MainContainer } from './style';
import GroupIcon from '@material-ui/icons/Group';

const Sidebar = (props) => {
    const profileData = JSON.parse(localStorage.getItem('Feed_portal') || '{}');
    let imageUrl = profileData.picture;
    let fullName = profileData.name;
    let email = profileData.email;
    const currentUser = profileData.role;
    function activeRoute(routeName) {
        return props.location.pathname.indexOf(routeName) > -1 ? 'active' : '';
    }
    if (!props.show) {
        return null;
    }

    return (
        <MainContainer>
            <div className="sidebar" data-color={props.backgroundColor}>
                <div className="main-container">
                    <div className="header-top-section">
                        <div className="logo">
                            <GroupIcon className="group-icon"></GroupIcon>
                            <a className="simple-text logo-normal">Feed Resource Portal</a>
                        </div>
                        <div className="content-container">
                            <div className="center-container">
                                <div className="name-container">{fullName}</div>
                                <div className="email-container">{email}</div>
                                <div className="image-container">
                                    <img src={imageUrl} alt="Profile" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="sidebar-wrapper">
                        <Nav>
                            {props.routes.map((prop, key) => {
                                if (prop.role && currentUser && prop.role.indexOf(currentUser) === -1) {
                                    // role not authorised so redirect to home page
                                    return null;
                                }
                                if (prop.redirect) return null;
                                return (
                                    <li
                                        className={
                                            activeRoute(prop.layout + prop.path) +
                                            (prop.pro ? ' active active-pro' : '')
                                        }
                                        key={key}
                                    >
                                        <NavLink
                                            to={prop.layout + prop.path}
                                            className="nav-link"
                                            activeClassName="active"
                                        >
                                            <i className={'now-ui-icons ' + prop.icon} />
                                            <p>{prop.name}</p>
                                        </NavLink>
                                    </li>
                                );
                            })}
                        </Nav>
                    </div>
                </div>
            </div>
        </MainContainer>
    );
};
export default Sidebar;
