import React from 'react';
import { Layout } from './LayoutStyle';
import MenuBookIcon from '@material-ui/icons/MenuBook';
import SearchIcon from '@material-ui/icons/Search';
import { BenchFilterSelect } from '../../core/utils/selectFilter';
import SelectFilter from '../SelectFilter/component';
import SelectSearchFilter from '../SelectSearchFilter/component';

const layout = (props) => {
    let filterStatus: any = null;
    if (props.isUser) {
        filterStatus = (
            <SelectFilter options={BenchFilterSelect} selected={(value) => props.filterChanged(value)}></SelectFilter>
        );
    } else if (props.filterProjects) {
        filterStatus = (
            <SelectSearchFilter searchTag={(value) => props.filterChanged(value)}></SelectSearchFilter>
        );
    }
    return (
        <Layout>
            <div className="project-container">
                <div className="heading">
                    <div className="logo-img">
                        <MenuBookIcon></MenuBookIcon>
                    </div>
                    <div className="heading-text">{props.heading}</div>
                </div>
                <div className="search-container">
                    <SearchIcon className="search-icon"></SearchIcon>
                    <input
                        type="text"
                        placeholder="Search.."
                        className="filter-text"
                        onChange={(e) => props.searchString(e)}
                    />
                </div>
                <div className="add-button-container">
                    {filterStatus}
                    <button className="btn btn-add" onClick={() => props.addNew(true)}>
                        {props.btnText}
                    </button>
                </div>
            </div>
        </Layout>
    );
};

export default layout;
