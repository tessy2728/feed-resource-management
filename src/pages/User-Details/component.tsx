import React, { useEffect } from 'react';

const UserDetailComponent = (props) => {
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
            <div className="row mt-3">
                <div className="col-3">
                    <label>Days in Bench: </label>
                </div>
                <div className="col-9">
                    <div>{props.initialState.diffDays ? props.initialState.diffDays: 0}</div>
                </div>
            </div>
        </div>
    );
};

export default UserDetailComponent;
