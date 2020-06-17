import React, { useEffect } from 'react';
import { Roles } from '../../components/PrivateRoutes/roles';
import { MainContainer } from './style';
import AccountBoxIcon from '@material-ui/icons/AccountBox';
import GroupIcon from '@material-ui/icons/Group';
import TodayIcon from '@material-ui/icons/Today';

const UserDetailComponent = (props) => {
    const accesibleRoles = [Roles.Admin, Roles.Manager];
    let showLabel = true;
    const profileData = JSON.parse(localStorage.getItem('Feed_portal') || '{}');
    const currentUser = profileData.role;
    if (accesibleRoles.indexOf(currentUser) === -1) {
        showLabel = false;
    }
    return (
        <MainContainer>
            <div className="detail-container">
                <div className="avatar-container">
                    <div className="circle">{props.initialState.fullName.substring(0, 3)}</div>
                </div>
                <div className="content-container">
                    <div className="fullName">{props.initialState.fullName}</div>
                    <div className="designation ">{props.initialState.designation}</div>
                    <div className="email mb-2">{props.initialState.email}</div>
                    <div className="id-group-container my-2">
                        <div className="emp-id">
                            <AccountBoxIcon></AccountBoxIcon>
                            <span className="pl-2">{props.initialState.qbId}</span>
                        </div>
                        <div className="feed-icon">
                            <GroupIcon></GroupIcon>
                            <span className="pl-2">Feed</span>
                        </div>
                    </div>
                    {props.initialState.benchDate ? (
                        <div className="bench-details mb-2">
                            <div className="">Benched from</div>
                            <div className="">
                                <TodayIcon></TodayIcon>
                                <span className="pl-2">
                                    {new Date(props.initialState.benchDate).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                    ) : null}
                    <div className="projects-container mb-2">Projects: {props.initialState.projects}</div>
                    <div className="technology-container my-2">Technologies: {props.initialState.technology}</div>
                    {showLabel ? (
                        <div className="days-bench my-2">
                            Days in Bench: {props.initialState.diffDays ? props.initialState.diffDays : 0}
                        </div>
                    ) : null}
                </div>
            </div>
        </MainContainer>
    );
};

export default UserDetailComponent;
