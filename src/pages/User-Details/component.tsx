import React, { useEffect } from 'react';

const UserDetailComponent = (props) => {
    // useEffect(() => {

    // }, []);
    // const parseData = (data) => {
    //     const d = new Date(data.benchDate).valueOf();
    //     const date2 = new Date().valueOf();
    //     const diffTime = Math.abs(date2 - d);
    //     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    //     if (data.inBench) {
    //         debugger
    //         data.diffDays = diffDays
    //     }
    //     // data.projects.map((data) => data.project.projectName).join(', ')
    //     return data;
    // };
    // let userDetail = parseData(props.initialState);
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
                    <div>{props.initialState.projects}</div>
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
