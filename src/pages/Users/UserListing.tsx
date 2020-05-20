import React, { useEffect, useState } from 'react';
import ProjectTable from '../../components/ProjectTableComponent/index';
import UILayout from '../../components/UI-layout/UI-layout';
import { MainContainer } from './UserStyle';
import Dialog from '../../components/Popup/Popup';
import AddUser from './Add-users/component';

const Projects = () => {

    const [open, setOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);


    useEffect(() => {
        
    },[])

    const togglePopup = (value) => {
        setOpen(value);
        setSubmitted(false);
    }

    const submit = (value) => {
        setSubmitted(true);
    }



    return (
        <MainContainer>
            <UILayout addNew={togglePopup} heading='Users' btnText='Add User'></UILayout>
            <div className="table-container">
                <ProjectTable></ProjectTable>
            </div>
            <Dialog state={open} toggleDialogBox={togglePopup} handleSubmit={submit} width='sm' heading='Add User'><AddUser submitted={submitted}></AddUser></Dialog>
        </MainContainer>
    );
};

export default Projects;
