import React, { useEffect, useState } from 'react';
import ProjectTable from '../../components/ProjectTableComponent/index';
import UILayout from '../../components/UI-layout/UI-layout';
import { MainContainer } from './UserStyle';
import Dialog from '../../components/Popup/Popup';
import AddUser from './Add-users/component';
import { listUserfuntion } from '../../slices/addUserSlice';
import { useDispatch } from 'react-redux';

const Projects = () => {
    const [open, setOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [edit, setEdit] = useState(false);
    const [initialState, setInitialState] = useState([]);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(listUserfuntion('user/list?limit=2&skip=0'));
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
            <UILayout addNew={togglePopup} heading="Users" btnText="Add User"></UILayout>
            <div className="table-container">
                <ProjectTable editModal={(data) => editData(data)}></ProjectTable>
            </div>
            <Dialog state={open} toggleDialogBox={togglePopup} handleSubmit={submit} width="sm" heading="Add User">
                <AddUser submitted={submitted} edit={edit} initialState={initialState}></AddUser>
            </Dialog>
        </MainContainer>
    );
};

export default Projects;
