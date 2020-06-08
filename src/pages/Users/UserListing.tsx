import React, { useEffect, useState } from 'react';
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

const Projects = () => {
    const [open, setOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [edit, setEdit] = useState(false);
    const [initialState, setInitialState] = useState([]);
    const dispatch = useDispatch();
    const isCrud = useSelector((state: DefaultStore) => state.userCrud.updating);
    const usersList = useSelector((state: DefaultStore) => state.userCrud.users);
    const totalCount = useSelector((state: DefaultStore) => state.userCrud.count);
    const [rows, setRows]: any = useState([]);
    const [addProject, setAddProject] = useState(false);

    useEffect(() => {
        if (!isCrud) {
            dispatch(listUserfuntion('user/list?limit=10&skip=0'));
        }
    }, [isCrud]);

    useEffect(() => {
        return () => {
            dispatch(clearState());
        };
    }, []);

    useEffect(() => {
        let edited = [];
        if (usersList.length > 0) {
            edited = usersList.map((item) =>
                createData(
                    item.id,
                    item.qbId,
                    item.fullName,
                    item.email,
                    item.projects.map(data => data.project.projectName).join(', '),
                    item.roles.length > 0 ? item.roles[0].role.roleName : '',
                    item.roles.length > 0 ? item.roles[0].role.roleCode : '',
                ),
            );
            setRows(edited);
        }
    }, [usersList]);

    const createData = (
        id: string,
        qbId: string,
        fullName: string,
        email: string,
        projects: string,
        roleName: string,
        role: string,
    ) => {
        return { id, qbId, fullName, email, projects, roleName, role };
    };

    const togglePopup = (value) => {
        setAddProject(false);
        setOpen(value);
        setSubmitted(false);
        setEdit(false);
        setInitialState([]);
    };

    const submit = (value) => {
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
        dispatch(deleteUserfuntion('user/remove', deleteData));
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

        const debouncedFn = _.debounce(() => {
            let searchString = event.target.value;
            if (searchString !== '') {
                dispatch(searchUserfuntion('user/list?limit=5&skip=0&search=' + searchString));
            } else {
                dispatch(searchUserfuntion('user/list?limit=10&skip=0'));
            }
        }, 500);
        debouncedFn();
    };

    const filterChanged = (val) => {
        if (val && val.length) {
            dispatch(searchUserfuntion('user/list?limit=10&skip=0&inBench=' + val));
        }
    };

    const changePage = (page) => {
        if (usersList.length < totalCount) {
            dispatch(listUserfuntion('user/list?limit=10&skip=' + (page) * 10));
        }
    }


    let popupContent: any = null;
    if (!addProject) {
        popupContent = (
            <AddUser
                submitted={submitted}
                edit={edit}
                initialState={initialState}
                submitError={errorSubmit}
                toggleDialogBox={togglePopup}
            ></AddUser>
        );
    } else {
        popupContent = (
            <UserProject
                submitted={submitted}
                edit={edit}
                initialState={initialState}
                submitError={errorSubmit}
                toggleDialogBox={togglePopup}
            ></UserProject>
        );
    }

    return (
        <MainContainer>
            <UILayout
                addNew={togglePopup}
                heading="Users"
                btnText="Add User"
                isUser
                searchString={(e) => searchUser(e)}
                filterChanged={(val) => filterChanged(val)}
            ></UILayout>
            <div className="table-container">
                <UserTable
                    tableheader={UserListingHeader}
                    tableData={rows}
                    isUser
                    totalCount={totalCount}
                    editModal={(data) => editData(data)}
                    deleteModal={(data) => deleteData(data)}
                    addProject={(data) => maptoProject(data)}
                    changePage={(page) => changePage(page)}
                ></UserTable>
            </div>
            <Dialog
                state={open}
                toggleDialogBox={togglePopup}
                handleSubmit={submit}
                width="sm"
                heading={addProject ? 'Assign to Project' : 'Add User'}
            >
                {popupContent}
            </Dialog>
        </MainContainer>
    );
};

export default Projects;
