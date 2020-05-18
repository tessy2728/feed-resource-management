import React, { useEffect, useState } from 'react';
import ProjectTable from '../../components/ProjectTableComponent/index';
import UILayout from '../../components/UI-layout/UI-layout';
import { MainContainer } from './ProjectsStyle';
import Dialog from '../../components/Popup/Popup'

const Projects = () => {

    const [open, setOpen] = useState(false);


    useEffect(() => {
        
    },[])

    const togglePopup = (value) => {
        setOpen(value);
    }



    return (
        <MainContainer>
            <UILayout addNewProject={togglePopup}></UILayout>
            <div className="table-container">
                <ProjectTable></ProjectTable>
            </div>
            <Dialog state={open} toggleDialogBox={togglePopup}></Dialog>
        </MainContainer>
    );
};

export default Projects;
