import React, { useEffect, useState } from 'react';
import ProjectTable from '../../components/ProjectTableComponent/index';
import UILayout from '../../components/UI-layout/UI-layout';
import { MainContainer } from './ProjectsStyle';
import Dialog from '../../components/Popup/Popup';
import AddProject from './Add-Projects/component';

const Projects = () => {

    const [open, setOpen] = useState(false);


    useEffect(() => {
        
    },[])

    const togglePopup = (value) => {
        setOpen(value);
    }



    return (
        <MainContainer>
            <UILayout addNew={togglePopup} heading='Projects' btnText='Add Project'></UILayout>
            <div className="table-container">
                <ProjectTable></ProjectTable>
            </div>
            <Dialog state={open} toggleDialogBox={togglePopup} heading='Add Project'><AddProject></AddProject></Dialog>
        </MainContainer>
    );
};

export default Projects;
