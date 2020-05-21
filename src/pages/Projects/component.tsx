import React, { useEffect, useState } from 'react';
import ProjectTable from '../../components/ProjectTableComponent/index';
import UILayout from '../../components/UI-layout/UI-layout';
import { MainContainer } from './ProjectsStyle';
import Dialog from '../../components/Popup/Popup';
import AddProject from './Add-Projects/component';
import { useDispatch } from 'react-redux';
import { listProject } from '../../slices/addProjectSlice';

const Projects = () => {
    const [open, setOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [edit, setEdit] = useState(false);
    const [initialState, setInitialState] = useState([]);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(listProject('user/list?limit=2&skip=0'));
    }, []);

    const togglePopup = (value) => {
        setOpen(value);
        setSubmitted(false);
        setEdit(false);
        setInitialState([]);
    };

    const submit = (value) => {
        setSubmitted(true);
    };

    const editData = (data) => {
        setOpen(true);
        setEdit(true);
        setInitialState(data);
    };

    return (
        <MainContainer>
            <UILayout addNew={togglePopup} heading="Projects" btnText="Add Project"></UILayout>
            <div className="table-container">
                <ProjectTable></ProjectTable>
            </div>
            <Dialog state={open} toggleDialogBox={togglePopup} handleSubmit={submit} heading="Add Project">
                <AddProject submitted={submitted} edit={edit} initialState={initialState}></AddProject>
            </Dialog>
        </MainContainer>
    );
};

export default Projects;
