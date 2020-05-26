import React, { useEffect, useState } from 'react';
import UserTable from '../../components/ProjectTableComponent/index';
import UILayout from '../../components/UI-layout/UI-layout';
import { MainContainer } from './UserStyle';
import Dialog from '../../components/Popup/Popup';
import AddUser from './Add-users/component';
import { listUserfuntion, deleteUserfuntion, searchUserfuntion, clearState } from '../../slices/addUserSlice';
import { useDispatch, useSelector } from 'react-redux';
import { DefaultStore } from '../../core/model/store.model';
import * as _ from 'lodash';


const Projects = () => {
    const [open, setOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [edit, setEdit] = useState(false);
    const [initialState, setInitialState] = useState([]);
    const dispatch = useDispatch();
    const  isCrud  = useSelector((state: DefaultStore) => state.userCrud.updating);

    useEffect(() => {
        if (!isCrud)
        dispatch(listUserfuntion('user/list?limit=10&skip=0'));
        return () => {
            dispatch(clearState());
          };
    }, [isCrud]);

    const togglePopup = (value) => {
        setOpen(value);
        setSubmitted(false);
        setEdit(false);
        setInitialState([]);
    };

    const submit = (value) => {
        setSubmitted(true);
    };

    const editData = (data) => {
        setOpen(true);
        setEdit(true);
        setInitialState(data);
    };

    const errorSubmit = () => {
        setSubmitted(false);
    };

    const deleteData = (data) => {
        let ids: any = [];
        ids.push(data.id)
        const deleteData = {
            ids
        }
        dispatch(deleteUserfuntion('user/remove', deleteData));
    }


    const searchUser = (event) => {
        /* signal to React not to nullify the event object */
        event.persist();
        
          const debouncedFn =  _.debounce(() => {
             let searchString = event.target.value;
             if (searchString !== '') {
                 dispatch(searchUserfuntion('user/list?limit=5&skip=0&search=' + searchString))
             } else {
                dispatch(searchUserfuntion('user/list?limit=10&skip=0'));
             }
          }, 500);
        debouncedFn();
    }

    return (
        <MainContainer>
            <UILayout addNew={togglePopup} heading="Users" btnText="Add User" searchString={(e) => searchUser(e)}></UILayout>
            <div className="table-container">
                <UserTable
                    editModal={(data) => editData(data)}
                    deleteModal={(data) => deleteData(data)}
                ></UserTable>
            </div>
            <Dialog state={open} toggleDialogBox={togglePopup} handleSubmit={submit} width="sm" heading="Add User">
                <AddUser
                    submitted={submitted}
                    edit={edit}
                    initialState={initialState}
                    submitError={errorSubmit}
                    toggleDialogBox={togglePopup}
                ></AddUser>
            </Dialog>
        </MainContainer>
    );
};

export default Projects;
