import React, { useEffect, useState } from 'react';
import ProjectTable from '../../components/ProjectTableComponent/ProjectTable';
import UILayout from '../../components/UI-layout/UI-layout';
import { MainContainer } from './ProjectsStyle';
import Dialog from '../../components/Popup/Popup';
import AddProject from './Add-Projects/component';
import { useDispatch, useSelector } from 'react-redux';
import { listProject, deleteProject, editProject } from '../../slices/addProjectSlice';
import * as _ from 'lodash';
import { DefaultStore } from '../../core/model/store.model';

const Projects = () => {
    const [open, setOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [edit, setEdit] = useState(false);
    const [initialState, setInitialState] = useState([]);
    const dispatch = useDispatch();
    const  isCrud  = useSelector((state: DefaultStore) => state.projectCrud.updating);

    useEffect(() => {
        if (!isCrud) {
            dispatch(listProject('project?limit=50&skip=0'));
        }
    }, [isCrud]);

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

    const deleteData = (data) => {
        let ids: any = [];
        ids.push(data.id)
        const deleteData = {
            ids
        }
        dispatch(deleteProject('project/remove', deleteData));
    }

    const searchProjects = (e) => {
        e.persist();
        const param = e.target.value;
        dispatch(listProject('project?limit=50&skip=0&search=param'));
    }

    const searchProject = (event) => {
        /* signal to React not to nullify the event object */
        event.persist();
        
          const debouncedFn =  _.debounce(() => {
             let searchString = event.target.value;
             if (searchString !== '') {
                 dispatch(listProject('project?limit=50&skip=0&search=' + searchString))
             } else {
                dispatch(listProject('project?limit=50&skip=0'));
             }
          }, 500);
        debouncedFn();
    }


    return (
        <MainContainer>
            <UILayout addNew={togglePopup} heading="Projects" btnText="Add Project" searchString={(e) => searchProject(e)}></UILayout>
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
