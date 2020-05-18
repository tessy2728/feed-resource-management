import React from 'react';
import { Layout } from './LayoutStyle';
import MenuBookIcon from '@material-ui/icons/MenuBook';
import SearchIcon from '@material-ui/icons/Search';

const layout = (props) => {
    return (
        <Layout>
            <div className="project-container">
                <div className="heading">
                    <div className="logo-img">
                        <MenuBookIcon></MenuBookIcon>
                    </div>
                    <div className="heading-text">Projects</div>
                </div>
                <div className="search-container">
                    <SearchIcon className="search-icon"></SearchIcon>
                    <input type="text" placeholder="Search.." className="filter-text" />
                </div>
                <div className="add-button-container">
                    <button className="btn btn-add" onClick={() => props.addNewProject(true)}>
                        Add Project
                    </button>
                </div>
            </div>
        </Layout>
    );
};

export default layout;
