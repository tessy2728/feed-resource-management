import React, { useEffect, useState, useRef } from 'react';
import UserTable from '../../components/ProjectTableComponent/Component';
import UILayout from '../../components/UI-layout/UI-layout';
import { MainContainer } from './UserStyle';
import Dialog from '../../components/Popup/Popup';
import AddUser from './Add-users/component';
import { listUserfuntion, deleteUserfuntion, searchUserfuntion, clearState } from '../../slices/addUserSlice';
import { useDispatch, useSelector } from 'react-redux';
import { DefaultStore } from '../../core/model/store.model';
import * as _ from 'lodash';
import { UserListingHeader } from '../../core/utils/projectTable';
import UserProject from '../User-Project/component';
import UserDetail from '../User-Details/component';
import { PaginationConstant } from '../../core/utils/paginationConstant';
import { BENCHSTATUS } from '../../core/utils/selectFilter';
import { DASHBOARD_COLOURS } from '../../core/utils/tagColors';

const Projects = (props) => {
    const [open, setOpen] = useState(false);
    const [page, setPage] = React.useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [edit, setEdit] = useState(false);
    const [initialState, setInitialState]: any = useState([]);
    const dispatch = useDispatch();
    const isCrud = useSelector((state: DefaultStore) => state.userCrud.updating);
    const usersList = useSelector((state: DefaultStore) => state.userCrud.users);
    const totalCount = useSelector((state: DefaultStore) => state.userCrud.count);
    const [rows, setRows]: any = useState([]);
    const [addProject, setAddProject] = useState(false);
    const [deleteConfirmationId, setDeleteConfirmationId]: any = useState(null);
    const [detail, setDetail] = useState(false);
    const [filterValue, setFilterValue]: any = useState(props.location.state?.filterValue);
    const [searchFilterValue, setSearchFilterValue]: any = useState(
        props.location.state?.technologies ? [props.location.state?.technologies] : null,
    );
    const [searchUserValue, setSearchUserValue]: any = useState(null);
    const [designationFilterValue, setDesignationFilterValue]: any = useState(props.location.state?.designation);
    const [btnText, setBtnText]: any = useState('Save');
    const searchRef: any = useRef();
    const [headerValues, setHeaderValues] = useState(UserListingHeader);
    const firstUpdate = useRef(true);

    useEffect(() => {
        if (!isCrud) {
            if (firstUpdate.current && props.location.state) {
                firstUpdate.current = false;
                return;
            }
            // dispatch(listUserfuntion('user/list?limit=10&skip=0'));
            // setPage(0);
            // clearFilters();
            allSearch(0, true);
        }
    }, [isCrud]);

    useEffect(() => {
        return () => {
            dispatch(clearState());
        };
    }, []);

    useEffect(() => {
        if (filterValue || searchFilterValue || designationFilterValue) {
            allSearch();
        }

        let header = [...UserListingHeader];
        if (filterValue !== 'unallocated') {
            header[3] = {
                key: 'projects',
                label: 'Projects',
            };
        } else {
            header[3] = {
                key: 'benchDays',
                label: 'Days in Bench',
            };
        }
        setHeaderValues(header);
    }, [filterValue, searchFilterValue, designationFilterValue]);

    useEffect(() => {
        if (searchUserValue) {
            let test = searchUserValue;
            const debouncedFunction = _.debounce(() => {
                if (test === searchRef.current.value) {
                    allSearch();
                }
            }, 1000);
            debouncedFunction();
        } else if (searchUserValue === '') {
            allSearch();
        }
    }, [searchUserValue]);

    useEffect(() => {
        let edited = [];
        if (usersList.length > 0) {
            edited = usersList.map((item) =>
                createData(
                    item.id,
                    item.qbId,
                    item.fullName,
                    item.email,
                    item.projects.length
                        ? item.projects.map((data, index) => {
                              return (
                                  <React.Fragment key={index}>
                                      <span>{data.project.projectName}</span>
                                      <span
                                          className="skills mx-2"
                                          style={{ backgroundColor: DASHBOARD_COLOURS[BENCHSTATUS[data.userType]] }}
                                      >
                                          {' '}
                                          {BENCHSTATUS[data.userType]}
                                      </span>
                                  </React.Fragment>
                              );
                          })
                        : //       (data.project.projectName + ' (' + BENCHSTATUS[data.userType] + ')  ,')
                          //           .split(',')
                          //           .join(''),
                          //   )
                          '_',
                    // item.projects.map((data) => data.project.projectName).join(', '),
                    item.userSkills.map((user) => {
                        const tagDetail = {
                            id: user.skill.id,
                            tag: user.skill.tag,
                        };
                        return tagDetail;
                    }),
                    item.designation,
                    getBenchedDays(item),
                    item.roles.length > 0 ? item.roles[0].role.roleName : '',
                    item.roles.length > 0 ? item.roles[0].role.roleCode : '',
                ),
            );
            setRows(edited);
        }
        if (usersList && usersList.length === 0) {
            setRows([]);
        }
    }, [usersList]);

    const createData = (
        id: string,
        qbId: string,
        fullName: string,
        email: string,
        projects: string,
        technology: string,
        designation: string,
        benchDays: any,
        roleName: string,
        role: string,
    ) => {
        return { id, qbId, fullName, email, projects, roleName, technology, designation, benchDays, role };
    };

    const togglePopup = (value) => {
        setOpen(value);
        setAddProject(false);
        setSubmitted(false);
        setEdit(false);
        setInitialState([]);
        setDetail(false);
        setAddProject(false);
        setDeleteConfirmationId(null);
        setBtnText('Save');
    };

    const submit = async (value) => {
        if (deleteConfirmationId) {
            await dispatch(deleteUserfuntion('user/remove', deleteConfirmationId));
            togglePopup(false);
        }
        setSubmitted(true);
    };

    const editData = (data) => {
        setEdit(true);
        setInitialState(data);
        setOpen(true);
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
        // dispatch(deleteUserfuntion('user/remove', deleteData));
    };

    const maptoProject = (data) => {
        setAddProject(true);
        setEdit(true);
        setInitialState(data);
        setOpen(true);
    };

    const searchUser = (event) => {
        /* signal to React not to nullify the event object */
        event.persist();
        let searchString = event.target.value;
        setSearchUserValue(searchString);
        // const debouncedFn = _.debounce(() => {
        // }, 1000);
        // debouncedFn();
    };

    const filterChanged = (val) => {
        if (val && val.length) {
            setFilterValue(val);
        }
    };

    const searchFilterChanged = (val) => {
        if (val) {
            setSearchFilterValue(val);
        }
    };

    const filterDesignationChanged = (val) => {
        if (val) {
            setDesignationFilterValue(val);
        }
    };

    const allSearch = (page: any = null, crud = false) => {
        let url = '';

        if (filterValue) {
            url += '&inBench=' + filterValue;
        }
        if (searchRef.current.value && searchRef.current.value !== '') {
            url += '&search=' + searchRef.current.value;
        }
        if (designationFilterValue) {
            url += '&designation=' + designationFilterValue;
        }
        if (searchFilterValue) {
            if (searchFilterValue.length == 0) {
            } else {
                const arrStr = encodeURIComponent(JSON.stringify(searchFilterValue));
                url += '&skill=' + arrStr;
            }
        }
        if (page) {
            dispatch(
                listUserfuntion(
                    'user/list?limit=' + PaginationConstant.user + '&skip=' + page * PaginationConstant.user + url,
                ),
            );
        } else if (crud) {
            dispatch(listUserfuntion('user/list?limit=' + PaginationConstant.user + '&skip=0' + url));
        } else {
            dispatch(searchUserfuntion('user/list?limit=' + PaginationConstant.user + '&skip=0' + url));
            setPage(0);
        }
    };

    const changePage = (page) => {
        if (usersList.length <= page * PaginationConstant.user) {
            // dispatch(listUserfuntion('user/list?limit=10&skip=' + page * 10));
            allSearch(page);
        }
    };

    const gotoDetails = (data) => {
        setDetail(true);
        let user = usersList.find((user) => user.id === data.id);
        const tempUser = { ...user };
        tempUser.technology = tempUser.userSkills.map((item) => item.skill.tag).join(',');
        const userData = parseUserData(tempUser);
        setInitialState(userData);
        setOpen(true);
    };

    const parseUserData = (data) => {
        // const d = new Date(data.benchDate).valueOf();
        // const date2 = new Date().valueOf();
        // const diffTime = Math.abs(date2 - d);
        // const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const diffDays = getBenchedDays(data);
        if (data.inBench) {
            data.diffDays = diffDays;
        }
        // data.projects = data.projects.map((data) => data.project.projectName).join(', ');
        data.projects = data.projects.map((item, index) => {
            return (
                <React.Fragment key={index}>
                    <span>{item.project.projectName}</span>
                    <span
                        className="skills mx-2"
                        style={{ backgroundColor: DASHBOARD_COLOURS[BENCHSTATUS[item.userType]] }}
                    >
                        {' '}
                        {BENCHSTATUS[item.userType]}
                    </span>
                </React.Fragment>
            );
        })

        return data;
    };

    const getBenchedDays = (data) => {
        const d = new Date(data.benchDate).valueOf();
        const date2 = new Date().valueOf();
        const diffTime = Math.abs(date2 - d);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const clearFilters = () => {
        setSearchFilterValue([]);
        setFilterValue('');
        setSearchUserValue('');
        setDesignationFilterValue('');
    };

    let popupContent: any = null;
    let heading: any = null;
    let showSave = true;
    if (addProject) {
        heading = 'Assign to Project';
        popupContent = (
            <UserProject
                submitted={submitted}
                edit={edit}
                initialState={initialState}
                submitError={errorSubmit}
                toggleDialogBox={togglePopup}
            ></UserProject>
        );
    } else if (detail) {
        heading = initialState.fullName;
        showSave = false;
        popupContent = <UserDetail initialState={initialState} toggleDialogBox={togglePopup}></UserDetail>;
    } else if (deleteConfirmationId) {
        heading = 'Delete Confirmation';
        popupContent = 'Are you sure you want to delete user ' + initialState.fullName + ' ?';
    } else if (open) {
        heading = 'Add User';
        if (edit) {
            heading = 'Edit User';
        }
        popupContent = (
            <AddUser
                submitted={submitted}
                edit={edit}
                initialState={initialState}
                submitError={errorSubmit}
                toggleDialogBox={togglePopup}
            ></AddUser>
        );
    } else if (!open) {
        popupContent = null;
    }

    return (
        <MainContainer>
            <UILayout
                addNew={togglePopup}
                clear={clearFilters}
                heading="Users"
                btnText="Add User"
                parentRef={searchRef}
                isUser
                searchStringValue={searchUserValue}
                filterValue={filterValue}
                designationValue={designationFilterValue}
                skillValue={searchFilterValue}
                searchString={(e) => searchUser(e)}
                filterChanged={(val) => filterChanged(val)}
                filterDesignationChanged={(val) => filterDesignationChanged(val)}
                searchFilterChanged={(val) => searchFilterChanged(val)}
            ></UILayout>
            <div className="table-container">
                <UserTable
                    tableheader={headerValues}
                    tableData={rows}
                    isUser
                    page={page}
                    setPage={setPage}
                    totalCount={totalCount}
                    editModal={(data) => editData(data)}
                    deleteModal={(data) => deleteData(data)}
                    addProject={(data) => maptoProject(data)}
                    changePage={(page) => changePage(page)}
                    gotoDetails={(data) => gotoDetails(data)}
                ></UserTable>
            </div>
            <Dialog
                state={open}
                toggleDialogBox={togglePopup}
                showSave={showSave}
                handleSubmit={submit}
                width="sm"
                btnText={btnText}
                heading={heading}
            >
                {popupContent}
            </Dialog>
        </MainContainer>
    );
};

export default Projects;
