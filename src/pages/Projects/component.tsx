import React, { useEffect, useState, useRef } from 'react';
import ProjectTable from '../../components/ProjectTableComponent/Component';
import UILayout from '../../components/UI-layout/UI-layout';
import { MainContainer } from './ProjectsStyle';
import Dialog from '../../components/Popup/Popup';
import AddProject from './Add-Projects/component';
import { useDispatch, useSelector } from 'react-redux';
import { listProject, deleteProject, getProjectDetails } from '../../slices/addProjectSlice';
import * as _ from 'lodash';
import { DefaultStore } from '../../core/model/store.model';
import { ProjectListingHeader } from '../../core/utils/projectTable';

const Projects = (props) => {
    const [open, setOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [edit, setEdit] = useState(false);
    const [view, setView] = useState(false);
    const [initialState, setInitialState]: any = useState([]);
    const dispatch = useDispatch();
    const projectsList = useSelector((state: DefaultStore) => state.projectCrud.projects);
    const isCrud = useSelector((state: DefaultStore) => state.projectCrud.updating);
    const totalCount = useSelector((state: DefaultStore) => state.projectCrud.count);
    const [rows, setRows]: any = useState([]);
    const [page, setPage] = React.useState(0);
    const [searchFilterValue, setSearchFilterValue]: any = useState(
        props.location.state?.filterProjectTechnology ? [props.location.state?.filterProjectTechnology] : null,
    );
    const [searchProjectValue, setSearchProjectValue]: any = useState(null);
    const [projectTypeFilter, setProjectTypeFilter]: any = useState(props.location.state?.filterProjectType);
    const [btnText, setBtnText]: any = useState('Save');
    const [deleteConfirmationId, setDeleteConfirmationId]: any = useState(null);
    const searchRef: any = useRef();
    const firstUpdate = useRef(true);

    
    useEffect(() => {
        if (!isCrud) {
            if (firstUpdate.current && props.location.state) {
                firstUpdate.current = false;
                return;
            }
            // dispatch(listProject('project?limit=50&skip=0'));
            allSearch();
        }
    }, [isCrud]);

    useEffect(() => {
        if (searchProjectValue) {
            let test = searchProjectValue;
            const debouncedFunction = _.debounce(() => {
                if (test === searchRef.current.value) {
                    allSearch();
                }
            }, 1000);
            debouncedFunction();
        } else if (searchProjectValue === '') {
            allSearch();
        }
    }, [searchProjectValue]);

    useEffect(() => {
        if (searchFilterValue || projectTypeFilter) {
            allSearch();
        }
    }, [searchFilterValue, projectTypeFilter]);

    // useEffect(() => {
    //     if (props.location.state) {
    //         if (props.location.state.filterProjectType) {
    //             setProjectTypeFilter(props.location.state.filterProjectType);
    //         }
    //         if (props.location.state.filterProjectTechnology) {
    //             setSearchFilterValue([props.location.state.filterProjectTechnology])
    //         }
    //     }
    // }, []);

    useEffect(() => {
        let edited = [];
        if (projectsList.length > 0) {
            edited = projectsList.map((item) =>
                createData(
                    item.id,
                    item.projectName,
                    item.projectType === 'TM' ? 'Time & Material' : 'Fixed Cost',
                    item.projectStatus === 'upcoming' ? 'Upcoming' : 'Active',
                    item.technology.map((user) => user.tag.tag).join(','),
                    item.resources.length,
                ),
            );
            setRows(edited);
        }
        if (projectsList && projectsList.length === 0) {
            setRows([]);
        }
    }, [projectsList]);

    const createData = (id: string, projectName: string, projectType: string, projectStatus: string, technology: string, count: number) => {
        return { id, projectName, projectType, projectStatus, technology, count };
    };

    const togglePopup = (value) => {
        setOpen(value);
        setSubmitted(false);
        setEdit(false);
        setDeleteConfirmationId(null);
        setInitialState([]);
    };

    const submit = async (value) => {
        if (deleteConfirmationId) {
            await dispatch(deleteProject('project/remove', deleteConfirmationId));
            togglePopup(false);
        }
        setSubmitted(true);
    };

    const editData = async (data, view = false) => {
        const response: any = await dispatch(getProjectDetails('project/' + data.id));
        setOpen(true);
        setEdit(true);
        setView(view);
        setInitialState(response);
    };

    const errorSubmit = () => {
        setSubmitted(false);
    };

    const deleteData = (data) => {
        let ids: any = [];
        ids.push(data.id);
        const deleteData = {
            ids,
        };
        setInitialState(data);
        setDeleteConfirmationId(deleteData);
        setOpen(true);
        setBtnText('Confirm');
        // dispatch(deleteProject('project/remove', deleteData));
    };

    const searchProject = (event) => {
        /* signal to React not to nullify the event object */
        event.persist();

        let searchString = event.target.value;
        setSearchProjectValue(searchString);
        // const debouncedFn = _.debounce(() => {
        // }, 1000);
        // debouncedFn();
    };

    const filterChanged = (val) => {
        if (val) {
            setSearchFilterValue(val);
        }
    };

    const projectTypeChanged = (val) => {
        if (val) {
            setProjectTypeFilter(val);
        }
    };

    const allSearch = () => {
        let url = '';
        if (searchRef.current.value && searchRef.current.value !== '') {
            url += '&search=' + searchRef.current.value;
        }
        if (projectTypeFilter) {
            if(projectTypeFilter !== 'upcoming')
                url += '&projectType=' + projectTypeFilter;
            else
                url += '&projectStatus=' + projectTypeFilter;
        }
        if (searchFilterValue) {
            if (searchFilterValue.length !== 0) {
                const arrStr = encodeURIComponent(JSON.stringify(searchFilterValue));
                url += '&tag=' + arrStr;
            }
        }
        dispatch(listProject('project?limit=50&skip=0' + url));
        setPage(0);
    };

    const clearFilters = () => {
        setSearchFilterValue([]);
        setSearchProjectValue('');
        setProjectTypeFilter('');
    };

    const changePage = (page) => {};

    let popupContent: any = null;
    let heading: any = null;
    let width = 'md';
    if (deleteConfirmationId) {
        heading = 'Delete Confirmation';
        width = 'sm';
        popupContent = 'Are you sure you want to delete project ' + initialState.projectName + ' ?';
    } else {
        heading = 'Add Project';
        if (edit) {
            heading = 'Edit Project';
        }
        popupContent = (
            <AddProject
                submitted={submitted}
                edit={edit}
                view={view}
                initialState={initialState}
                submitError={errorSubmit}
                toggleDialogBox={togglePopup}
            ></AddProject>
        );
    }

    return (
        <MainContainer>
            <UILayout
                addNew={togglePopup}
                clear={clearFilters}
                searchStringValue={searchProjectValue}
                heading="Projects"
                btnText="Add Project"
                parentRef={searchRef}
                filterProjects
                searchString={(e) => searchProject(e)}
                filterChanged={(val) => filterChanged(val)}
                technologyFilterValue={searchFilterValue}
                projectTypeValue={projectTypeFilter}
                projectTypeChanged={(val) => projectTypeChanged(val)}
            ></UILayout>
            <div className="table-container">
                <ProjectTable
                    tableheader={ProjectListingHeader}
                    tableData={rows}
                    totalCount={totalCount}
                    isProject
                    page={page}
                    setPage={setPage}
                    editModal={(data, view = false) => editData(data, view)}
                    deleteModal={(data) => deleteData(data)}
                    changePage={(page) => changePage(page)}
                ></ProjectTable>
            </div>
            <Dialog
                state={open}
                toggleDialogBox={togglePopup}
                btnText={btnText}
                showSave={true}
                view={view}
                handleSubmit={submit}
                heading={heading}
                width={width}
            >
                {popupContent}
            </Dialog>
        </MainContainer>
    );
};

export default Projects;
