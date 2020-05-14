import React, { useEffect } from 'react';
import ProjectTable from '../../components/ProjectTableComponent/index';
import UILayout from '../../components/UI-layout/UI-layout';
import { MainContainer } from './ProjectsStyle';

const Projects = () => {

    useEffect(() => {
        
    },[])



    return (
        <MainContainer>
            <UILayout></UILayout>
            <div className="table-container">
                <ProjectTable></ProjectTable>
            </div>
        </MainContainer>
    );
};

export default Projects;
