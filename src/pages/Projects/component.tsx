import React, { useEffect, useState } from 'react';
import ProjectTable from '../../components/ProjectTableComponent/ProjectTable';
import UILayout from '../../components/UI-layout/UI-layout';
import { MainContainer } from './ProjectsStyle';
import Dialog from '../../components/Popup/Popup';
import AddProject from './Add-Projects/component';
import { useDispatch } from 'react-redux';
import { listProject, deleteProject, editProject } from '../../slices/addProjectSlice';

const Projects = () => {
    const [open, setOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [edit, setEdit] = useState(false);
    const [initialState, setInitialState] = useState([]);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(listProject('project?limit=50&skip=0'));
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

    const errorSubmit = () => {
        setSubmitted(false);
    };

    const deleteData = async (data) => {
        let ids: any = [];
        ids.push(data.id)
        const deleteData = {
            ids
        }
        await dispatch(deleteProject('project/remove', deleteData));
    }

    return (
        <MainContainer>
            <UILayout addNew={togglePopup} heading="Projects" btnText="Add Project"></UILayout>
            <div className="table-container">
                <ProjectTable
                    editModal={(data) => editData(data)}
                    deleteModal={(data) => deleteData(data)}
                ></ProjectTable>
            </div>
            <Dialog state={open} toggleDialogBox={togglePopup} handleSubmit={submit} heading="Add Project" >
                <AddProject
                    submitted={submitted}
                    edit={edit}
                    initialState={initialState}
                    submitError={errorSubmit}
                    toggleDialogBox={togglePopup}
                ></AddProject>
            </Dialog>
        </MainContainer>
    );
};

export default Projects;
