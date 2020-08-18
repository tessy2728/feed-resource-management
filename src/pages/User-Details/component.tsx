import React, { useEffect } from 'react';
import { Roles } from '../../components/PrivateRoutes/roles';
import { MainContainer } from './style';
import AccountBoxIcon from '@material-ui/icons/AccountBox';
import GroupIcon from '@material-ui/icons/Group';
import TodayIcon from '@material-ui/icons/Today';
import { colours } from '../../core/config/tagColors';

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
                    <div className="email-skill">
                        <div className="email mb-2">{props.initialState.email}</div>
                        <div className="skills-container">
                            {props.initialState.technology.split(',').map((item, index) => {
                                return (
                                    <div
                                        key={index}
                                        className="skills"
                                        style={{
                                            backgroundColor: colours[item],
                                            marginTop: '3px',
                                        }}
                                    >
                                        {item}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    <div className="id-group-container my-2">
                        <div className="emp-id">
                            <AccountBoxIcon></AccountBoxIcon>
                            <span className="pl-2">{props.initialState.qbId}</span>
                        </div>
                    </div>
                    {props.initialState.benchDate && showLabel ? (
                        <div className="mb-2">
                            Benched from:
                            <span className="pl-2">
                                <TodayIcon></TodayIcon>
                                <span className="pl-2">
                                    {new Date(props.initialState.benchDate).toLocaleDateString()}
                                </span>
                            </span>
                        </div>
                    ) : null}
                    <div className="projects-container mb-2">
                        Projects: {props.initialState.projects.length ? props.initialState.projects : 'NIL'}
                    </div>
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
