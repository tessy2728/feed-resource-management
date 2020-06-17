import React from 'react';
import { Layout } from './LayoutStyle';
import MenuBookIcon from '@material-ui/icons/MenuBook';
import SearchIcon from '@material-ui/icons/Search';
import { BenchFilterSelect } from '../../core/utils/selectFilter';
import SelectFilter from '../SelectFilter/component';
import SelectSearchFilter from '../SelectSearchFilter/component';
import { Roles } from '../PrivateRoutes/roles';

const layout = (props) => {
    const accesibleRoles = [Roles.Admin, Roles.Manager];
    let showButton = true;
    const profileData = JSON.parse(localStorage.getItem('Feed_portal') || '{}');
    const currentUser = profileData.role;
    if (accesibleRoles.indexOf(currentUser) === -1) {
        showButton = false;
    }
    let filterStatus: any = null;
    if (props.isUser) {
        filterStatus = (
            <React.Fragment>
                {showButton ? (
                    <SelectFilter
                        options={BenchFilterSelect}
                        selected={(value) => props.filterChanged(value)}
                        value={props.filterValue}
                    ></SelectFilter>
                ) : null}
                <SelectSearchFilter searchTag={(value) => props.searchFilterChanged(value)}></SelectSearchFilter>
            </React.Fragment>
        );
    } else if (props.filterProjects) {
        filterStatus = <SelectSearchFilter searchTag={(value) => props.filterChanged(value)}></SelectSearchFilter>;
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
                        ref={props.parentRef}
                        placeholder="Search.."
                        className={props.isUser ? 'user-filter-text' : 'user-filter-text'}
                        onChange={(e) => props.searchString(e)}
                        value={props.searchStringValue ? props.searchStringValue: ''}
                    />
                </div>
                <div className="add-button-container">
                    {filterStatus}
                    <button className="btn btn-cancel" onClick={() => props.clear(true)}>
                        Clear
                    </button>
                    {showButton ? (
                        <button className="btn btn-add" onClick={() => props.addNew(true)}>
                            {props.btnText}
                        </button>
                    ) : null}
                </div>
            </div>
        </Layout>
    );
};

export default layout;
