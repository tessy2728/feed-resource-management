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
import { DASHBOARD_COLOURS } from '../../core/config/tagColors';
import { Roles } from '../../components/PrivateRoutes/roles';

const Projects = (props) => {
    const profileData = JSON.parse(localStorage.getItem('Feed_portal') || '{}');
    const currentUser = profileData.role;
    const accesibleRoles = [Roles.Admin, Roles.Manager];
    const [showButtons, setShowButtons] = React.useState(true);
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
    const [orderBy, setOrderBy]: any = React.useState('benchDays');
    const [order, setOrder]: any = React.useState('desc');

    useEffect(() => {
        if (orderBy) {
            const newRows = stableSort(rows, getComparator(order, orderBy));
            setRows(newRows);
        }
    }, [order]);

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
        if (accesibleRoles.indexOf(currentUser) === -1) {
            setShowButtons(false);
        }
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
        let edited: any = [];
        if (usersList.length > 0) {
            edited = usersList.map((item) =>
                createData(
                    item.id,
                    item.qbId,
                    item.fullName,
                    item.email,
                    item.projects.length
                        ? showButtons
                            ? item.projects.map((data, index) => {
                                  return (
                                      <React.Fragment key={index}>
                                          <>
                                              <span>{data.project.projectName}</span>
                                              <span
                                                  className="billable mx-2 d-inline-block"
                                                  style={{
                                                      backgroundColor: DASHBOARD_COLOURS[BENCHSTATUS[data.userType]],
                                                  }}
                                              >
                                                  {' '}
                                                  {BENCHSTATUS[data.userType]}
                                              </span>
                                          </>
                                      </React.Fragment>
                                  );
                              })
                            : item.projects.map((data) => data.project.projectName).join(', ')
                        : '_',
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
            if (filterValue === 'unallocated') {
                edited = stableSort(edited, getComparator(order, orderBy));
                setRows(edited);
            } else {
                setRows(edited);
            }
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
        data.projects = showButtons
            ? data.projects.map((item, index) => {
                  return (
                      <div key={index} className="mb-3 detail-project">
                          <div>{item.project.projectName}</div>
                          <div
                              className="billable mx-2"
                              style={{ backgroundColor: DASHBOARD_COLOURS[BENCHSTATUS[item.userType]] }}
                          >
                              {' '}
                              {BENCHSTATUS[item.userType]}
                          </div>
                      </div>
                  );
              })
            : data.projects.map((item) => item.project.projectName).join(', ');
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

    const handleRequestSort = (event: React.MouseEvent<unknown>, property) => {
        const isAsc = orderBy === 'benchDays' && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy('benchDays');
    };

    const createSortHandler = (property) => (event: React.MouseEvent<unknown>) => {
        handleRequestSort(event, property);
    };

    const getComparator = (order, orderBy) => {
        return order === 'desc'
            ? (a, b) => descendingComparator(a, b, orderBy)
            : (a, b) => -descendingComparator(a, b, orderBy);
    };

    const descendingComparator = (a, b, orderBy) => {
        if (b[orderBy] < a[orderBy]) {
            return -1;
        }
        if (b[orderBy] > a[orderBy]) {
            return 1;
        }
        return 0;
    };

    function stableSort<T>(array: T[], comparator: (a: T, b: T) => number) {
        const stabilizedThis = array.map((el, index) => [el, index] as [T, number]);
        stabilizedThis.sort((a, b) => {
            const order = comparator(a[0], b[0]);
            if (order !== 0) return order;
            return a[1] - b[1];
        });
        return stabilizedThis.map((el) => el[0]);
    }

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
                    sortClicked={(property) => createSortHandler(property)}
                    orderBy={orderBy}
                    order={order}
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
