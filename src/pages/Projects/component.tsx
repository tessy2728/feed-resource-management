import React, { useEffect, useState } from 'react';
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

const Projects = () => {
    const [open, setOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [edit, setEdit] = useState(false);
    const [initialState, setInitialState] = useState([]);
    const dispatch = useDispatch();
    const projectsList = useSelector((state: DefaultStore) => state.projectCrud.projects);
    const isCrud = useSelector((state: DefaultStore) => state.projectCrud.updating);
    const totalCount = useSelector((state: DefaultStore) => state.projectCrud.count);
    const [rows, setRows]: any = useState([]);
    const [page, setPage] = React.useState(0);
    const [searchFilterValue, setSearchFilterValue]: any = useState(null);
    const [searchProjectValue, setSearchProjectValue]: any = useState(null);

    useEffect(() => {
        if (!isCrud) {
            dispatch(listProject('project?limit=50&skip=0'));
        }
    }, [isCrud]);

    useEffect(() => {
        if (searchProjectValue || searchFilterValue) {
            allSearch();
        }
        if (searchFilterValue === '') {
            dispatch(listProject('project?limit=50&skip=0'));
            setPage(0);
        }
    }, [searchProjectValue, searchFilterValue]);

    useEffect(() => {
        let edited = [];
        if (projectsList.length > 0) {
            edited = projectsList.map((item) =>
                createData(
                    item.id,
                    item.projectName,
                    item.projectType === 'TM' ? 'Time & Material' : 'Fixed Cost',
                    item.technology.map((user) => user.tag.tag).join(',')
                    ),
            );
            setRows(edited);
        }
        if (projectsList && projectsList.length === 0) {
            setRows([]);
        }
    }, [projectsList]);

    const createData = (id: string, projectName: string, projectType: string, technology: string) => {
        return { id, projectName, projectType, technology };
    };

    const togglePopup = (value) => {
        setOpen(value);
        setSubmitted(false);
        setEdit(false);
        setInitialState([]);
    };

    const submit = (value) => {
        setSubmitted(true);
    };

    const editData = async (data) => {
        const response: any = await dispatch(getProjectDetails('project/' + data.id));
        setOpen(true);
        setEdit(true);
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
        dispatch(deleteProject('project/remove', deleteData));
    };

    const searchProject = (event) => {
        /* signal to React not to nullify the event object */
        event.persist();

        const debouncedFn = _.debounce(() => {
            let searchString = event.target.value;
            setSearchProjectValue(searchString);
        }, 500);
        debouncedFn();
    };

    const filterChanged = (val) => {
        if (val) {
            setSearchFilterValue(val);
        }
    };

    const allSearch = () => {
        let url = '';
        if (searchProjectValue && searchProjectValue !== '') {
            url += '&search=' + searchProjectValue;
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

    const changePage = (page) => {};

    return (
        <MainContainer>
            <UILayout
                addNew={togglePopup}
                heading="Projects"
                btnText="Add Project"
                filterProjects
                searchString={(e) => searchProject(e)}
                filterChanged={(val) => filterChanged(val)}
            ></UILayout>
            <div className="table-container">
                <ProjectTable
                    tableheader={ProjectListingHeader}
                    tableData={rows}
                    totalCount={totalCount}
                    page={page}
                    setPage={setPage}
                    editModal={(data) => editData(data)}
                    deleteModal={(data) => deleteData(data)}
                    changePage={(page) => changePage(page)}
                ></ProjectTable>
            </div>
            <Dialog state={open} toggleDialogBox={togglePopup} handleSubmit={submit} heading="Add Project">
                <AddProject
                    submitted={submitted}
                    edit={edit}
                    initialState={initialState}
                    submitError={errorSubmit}
                    toggleDialogBox={togglePopup}
                ></AddProject>
            </Dialog>
        </MainContainer>
    );
};

export default Projects;
