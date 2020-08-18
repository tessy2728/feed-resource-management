import React from 'react';
import { Layout } from './LayoutStyle';
import MenuBookIcon from '@material-ui/icons/MenuBook';
import SearchIcon from '@material-ui/icons/Search';
import {
    BenchFilterSelect,
    DesignationFilter,
    ProjectTypeFilter,
    componentStatusFilter,
} from '../../core/utils/selectFilter';
import SelectFilter from '../SelectFilter/component';
import SelectSearchFilter from '../SelectSearchFilter/component';
import { Roles } from '../PrivateRoutes/roles';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import CancelPresentationIcon from '@material-ui/icons/CancelPresentation';
import ClearIcon from '@material-ui/icons/Clear';
import PostAddIcon from '@material-ui/icons/PostAdd';
import AutoComplete from '../../components/AutoComplete/Component';

const layout = (props) => {
    const accesibleRoles = props.accesibleRoles || [Roles.Admin, Roles.Manager];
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
                <SelectFilter
                    options={DesignationFilter}
                    selected={(value) => props.filterDesignationChanged(value)}
                    value={props.designationValue}
                ></SelectFilter>
                <SelectSearchFilter
                    searchTag={(value) => props.searchFilterChanged(value)}
                    skillValue={props.skillValue}
                ></SelectSearchFilter>
            </React.Fragment>
        );
    } else if (props.filterProjects) {
        filterStatus = (
            <>
                {' '}
                <SelectFilter
                    options={ProjectTypeFilter}
                    selected={(value) => props.projectTypeChanged(value)}
                    value={props.projectTypeValue}
                ></SelectFilter>
                <SelectSearchFilter
                    searchTag={(value) => props.filterChanged(value)}
                    placeholder={'Filter technology'}
                    skillValue={props.technologyFilterValue}
                ></SelectSearchFilter>
            </>
        );
    } else {
        filterStatus = (
            <>
                <SelectSearchFilter
                    searchTag={(value) => props.searchFilterChanged(value)}
                    skillValue={props.technologyFilterValue}
                    placeholder={'Filter technology'}
                />
                <AutoComplete
                    onChange={(value) => props.ownerFilterChanged(value)}
                    defaultValue={props.ownerFilterValue}
                    styleClass={'mySelect autocomplete-search'}
                    placeholder={'Filter owner'}
                    resetOnClear={true}
                />
                <SelectFilter
                    options={componentStatusFilter}
                    selected={(value) => props.filterStatusChanged(value)}
                    value={props.statusValue}
                />
            </>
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
                {filterStatus ? (
                    <>
                        <div className="search-container">
                            <SearchIcon className="search-icon"></SearchIcon>
                            <input
                                type="text"
                                ref={props.parentRef}
                                placeholder="Search.."
                                className={props.isUser ? 'user-filter-text' : 'user-filter-text'}
                                onChange={(e) => props.searchString(e)}
                                value={props.searchStringValue ? props.searchStringValue : ''}
                            />
                        </div>
                        <div className="add-button-container">
                            {filterStatus}
                            <button className="btn btn-cancel" onClick={() => props.clear(true)} title="clear">
                                {/* Clear */}
                                <ClearIcon />
                            </button>
                            {showButton ? (
                                <button
                                    className="btn btn-add-icon"
                                    onClick={() => props.addNew(true)}
                                    title={props.isUser ? 'Add User' : 'Add Project'}
                                >
                                    {props.btnText === 'Add User' ? <PersonAddIcon /> : <PostAddIcon />}
                                </button>
                            ) : null}
                        </div>
                    </>
                ) : null}
            </div>
        </Layout>
    );
};

export default layout;
