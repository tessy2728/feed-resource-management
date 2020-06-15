import React, { useEffect } from 'react';
import { Roles } from '../../components/PrivateRoutes/roles';

const UserDetailComponent = (props) => {
    const accesibleRoles = [Roles.Admin, Roles.Manager];
    let showLabel = true;
    const profileData = JSON.parse(localStorage.getItem('Feed_portal') || '{}');
    const currentUser = profileData.role;
    if (accesibleRoles.indexOf(currentUser) === -1) {
        showLabel = false;
    }
    return (
        <div>
            <div className="row">
                <div className="col-3">
                    <label>Name: </label>
                </div>
                <div className="col-9 ">
                    <div>{props.initialState.fullName}</div>
                </div>
            </div>
            <div className="row mt-3">
                <div className="col-3">
                    <label>Email: </label>
                </div>
                <div className="col-9">
                    <div>{props.initialState.email}</div>
                </div>
            </div>
            <div className="row mt-3">
                <div className="col-3">
                    <label>Technologies: </label>
                </div>
                <div className="col-9">
                    <div>{props.initialState.technology}</div>
                </div>
            </div>
            <div className="row mt-3">
                <div className="col-3">
                    <label>Projects: </label>
                </div>
                <div className="col-9">
                    <div>{props.initialState.projects}</div>
                </div>
            </div>
            {showLabel ? (
                <div className="row mt-3">
                    <div className="col-3">
                        <label>Days in Bench: </label>
                    </div>
                    <div className="col-9">
                        <div>{props.initialState.diffDays ? props.initialState.diffDays : 0}</div>
                    </div>
                </div>
            ) : null}
        </div>
    );
};

export default UserDetailComponent;
