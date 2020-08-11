import React, { useEffect, useState, useRef } from 'react';
import moment from 'moment';
import * as _ from 'lodash';
import styled from 'styled-components';

import ComponentsTable from '../../components/ProjectTableComponent/Component';
import UILayout from '../../components/UI-layout/UI-layout';
import Dialog from '../../components/Popup/Popup';
import AddComponent from './Add-component/component';
import {
    listComponentfuntion,
    deleteComponentfuntion,
    searchComponentfuntion,
    clearState,
} from '../../slices/addComponentSlice';
import { Roles } from './../../components/PrivateRoutes/roles';
import { useDispatch, useSelector } from 'react-redux';
import { DefaultStore } from '../../core/model/store.model';
import { ComponentsListingHeader } from '../../core/utils/projectTable';
import ComponentDetail from './Component-Details/component';
import { PaginationConstant } from '../../core/utils/paginationConstant';
import AddNotes from './Add-notes/component';

export const MainContainer = styled.div`
    .table-container {
        padding: 0 2rem;
        margin-top: -3.5rem;
        border-radius: 8px;
    }
`;

const Components = (props) => {
    const dispatch = useDispatch();
    const isCrud = useSelector((state: DefaultStore) => state.componentCrud.updating);
    const [page, setPage] = React.useState(0);

    const [open, setOpen] = useState(false);
    const [btnText, setBtnText]: any = useState('Save');
    const [submitted, setSubmitted] = useState(false);
    const [edit, setEdit] = useState(false);
    const [initialState, setInitialState]: any = useState([]);
    const [addNotes, setAddNotes] = useState(false);
    const [deleteConfirmationId, setDeleteConfirmationId]: any = useState(null);
    const [detail, setDetail] = useState(false);

    const componentsList = useSelector((state: DefaultStore) => state.componentCrud.components);
    const totalCount = useSelector((state: DefaultStore) => state.componentCrud.count);
    const [rows, setRows]: any = useState([]);

    const searchRef: any = useRef();
    const [searchComponentValue, setSearchComponentValue]: any = useState(null);
    const [statusFilterValue, setStatusFilterValue]: any = useState('');
    const [technologyFilterValue, setTechnologyFilterValue]: any = useState([]);
    const [ownerFilterValue, setOwnerFilterValue]: any = useState({});

    const [headerValues, setHeaderValues] = useState(ComponentsListingHeader);

    const allSearch = (page: any = null, crud = false) => {
        let url = '';
        if (searchRef.current.value && searchRef.current.value !== '') {
            url += '&search=' + searchRef.current.value;
        }
        if (statusFilterValue) {
            url += '&status=' + statusFilterValue;
        }
        if (technologyFilterValue) {
            if (technologyFilterValue.length) {
                const arrStr = encodeURIComponent(JSON.stringify(technologyFilterValue));
                url += '&technology=' + arrStr;
            }
        }
        if (ownerFilterValue.id) {
            const arrStr = encodeURIComponent(JSON.stringify([ownerFilterValue.id]));
            url += '&owner=' + arrStr;
        }
        if (page) {
            dispatch(
                listComponentfuntion(
                    'component?limit=' +
                        PaginationConstant.components +
                        '&skip=' +
                        page * PaginationConstant.components +
                        url,
                ),
            );
        } else if (crud) {
            dispatch(listComponentfuntion('component?limit=' + PaginationConstant.components + '&skip=0' + url));
        } else {
            dispatch(searchComponentfuntion('component?limit=' + PaginationConstant.components + '&skip=0' + url));
            setPage(0);
        }
    };

    useEffect(() => {
        if (!isCrud) {
            allSearch(0, true);
        }
    }, [isCrud]);

    useEffect(() => {
        return () => {
            dispatch(clearState());
        };
    }, []);

    useEffect(() => {
        if (technologyFilterValue || statusFilterValue || ownerFilterValue) {
            allSearch();
        }

        const header = [...ComponentsListingHeader];
        setHeaderValues(header);
    }, [technologyFilterValue, statusFilterValue, ownerFilterValue]);

    useEffect(() => {
        if (searchComponentValue) {
            const test = searchComponentValue;
            const debouncedFunction = _.debounce(() => {
                if (test === searchRef.current.value) {
                    allSearch();
                }
            }, 1000);
            debouncedFunction();
        } else if (searchComponentValue === '') {
            allSearch();
        }
    }, [searchComponentValue]);

    const createData = (
        id: string,
        name: string,
        description: string,
        technology: Record<string, any>,
        status: string,
        owner: Record<string, any>,
        assignee: Record<string, any>,
        startDate: string,
        notes: string,
        updatedDate: string,
        repoUrl: string,
        npmUrl: string,
        documentationUrl: string,
    ) => {
        return {
            id,
            name,
            description,
            technology,
            status,
            owner,
            assignee,
            startDate,
            notes,
            updatedDate,
            repoUrl,
            npmUrl,
            documentationUrl,
        };
    };

    useEffect(() => {
        let edited: any = [];

        if (componentsList.length > 0) {
            edited = componentsList.map((item) =>
                createData(
                    item.id,
                    item.name,
                    item.description,
                    item.technology,
                    item.status,
                    item.owner,
                    item.assignee,
                    item.startDate,
                    item.notes,
                    moment(item.updatedAt).format('DD/MM/YYYY'),
                    item.repoUrl,
                    item.npmUrl,
                    item.documentationUrl,
                ),
            );
            setRows(edited);
        }
        if (componentsList && componentsList.length === 0) {
            setRows([]);
        }
    }, [componentsList]);

    const togglePopup = (value) => {
        setOpen(value);
        setAddNotes(false);
        setSubmitted(false);
        setEdit(false);
        setInitialState([]);
        setDetail(false);
        setAddNotes(false);
        setDeleteConfirmationId(null);
        setBtnText('Save');
    };

    const submit = async (value) => {
        if (deleteConfirmationId) {
            await dispatch(deleteComponentfuntion('component/remove', deleteConfirmationId));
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
        const ids: any = [];
        ids.push(data.id);
        const deleteData = {
            ids,
        };
        setInitialState(data);
        setDeleteConfirmationId(deleteData);
        setOpen(true);
        setBtnText('Confirm');
    };

    const addNewNote = (data) => {
        setAddNotes(true);
        setEdit(true);
        setInitialState(data);
        setOpen(true);
    };

    const searchComponent = (event) => {
        /* signal to React not to nullify the event object */
        event.persist();
        const searchString = event.target.value;
        setSearchComponentValue(searchString);
    };

    const technologyFilterChanged = (val) => {
        if (val) {
            setTechnologyFilterValue(val);
        }
    };

    const ownerFilterChanged = (val) => {
        const value = val ? val : {};
        setOwnerFilterValue(value);
    };

    const filterStatusChanged = (val) => {
        setStatusFilterValue(val);
    };

    const changePage = (page) => {
        if (componentsList.length <= page * PaginationConstant.components) {
            allSearch(page);
        }
    };

    const clearFilters = () => {
        setTechnologyFilterValue([]);
        setOwnerFilterValue({});
        setSearchComponentValue('');
        setStatusFilterValue('');
    };

    let popupContent: any = null;
    let popupWidth: any = null;
    let heading: any = null;
    let showSave = true;

    if (addNotes) {
        heading = 'Add Notes';
        popupContent = (
            <AddNotes
                submitted={submitted}
                initialState={initialState}
                submitError={errorSubmit}
                toggleDialogBox={togglePopup}
            />
        );
        popupWidth = 'sm';
    } else if (detail) {
        heading = initialState.fullName;
        showSave = false;
        popupContent = <ComponentDetail initialState={initialState} toggleDialogBox={togglePopup} />;
        popupWidth = 'md';
    } else if (deleteConfirmationId) {
        heading = 'Delete Confirmation';
        popupContent = 'Are you sure you want to delete the component ' + initialState.name + ' ?';
        popupWidth = 'sm';
    } else if (open) {
        heading = 'Add Component';
        if (edit) {
            heading = 'Edit Component';
        }
        popupContent = (
            <AddComponent
                submitted={submitted}
                edit={edit}
                initialState={initialState}
                submitError={errorSubmit}
                toggleDialogBox={togglePopup}
            />
        );
        popupWidth = 'sm';
    } else if (!open) {
        popupContent = null;
        popupWidth = 'sm';
    }

    const parseComponentData = (data) => {
        data.technology = data.technology.tag;
        return data;
    };

    const gotoDetails = (data) => {
        setDetail(true);
        const component = componentsList.find((component) => component.id === data.id);
        const componentData = parseComponentData({ ...component });
        setInitialState(componentData);
        setOpen(true);
    };

    return (
        <MainContainer>
            <UILayout
                isComponent
                accesibleRoles={[Roles.Admin, Roles.Manager, Roles.User]}
                addNew={togglePopup}
                clear={clearFilters}
                heading="Components"
                btnText="Add Component"
                parentRef={searchRef}
                searchString={(e) => searchComponent(e)}
                searchStringValue={searchComponentValue}
                statusValue={statusFilterValue}
                filterStatusChanged={(val) => filterStatusChanged(val)}
                technologyFilterValue={technologyFilterValue}
                searchFilterChanged={(val) => technologyFilterChanged(val)}
                ownerFilterValue={ownerFilterValue}
                ownerFilterChanged={(val) => ownerFilterChanged(val)}
            />
            <div className="table-container">
                <ComponentsTable
                    isComponent
                    tableheader={headerValues}
                    tableData={rows}
                    page={page}
                    paginationConstant={PaginationConstant.components}
                    setPage={setPage}
                    totalCount={totalCount}
                    gotoDetails={(data) => gotoDetails(data)}
                    editModal={(data) => editData(data)}
                    deleteModal={(data) => deleteData(data)}
                    addNotes={(data) => addNewNote(data)}
                    changePage={(page) => changePage(page)}
                />
            </div>
            <Dialog
                state={open}
                toggleDialogBox={togglePopup}
                showSave={showSave}
                handleSubmit={submit}
                width={popupWidth}
                btnText={btnText}
                heading={heading}
            >
                {popupContent}
            </Dialog>
        </MainContainer>
    );
};

export default Components;
