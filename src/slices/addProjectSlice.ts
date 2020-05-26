import axios from '../core/axios/index';
import { createSlice, createAction } from '@reduxjs/toolkit';
import { showToaster } from './toasterSlice';
import { authStart, authFinished, authFail } from './authSlice';

const initialState = {
    projects: [],
    count: 0,
    updating: false
};

const addProject = createSlice({
    name: 'project',
    initialState,
    reducers: {
        projectsList(state, action) {
            state.projects = (action.payload.data);
            state.count = action.payload.count
        },
        projectsCrudStart(state) {
            state.updating = true;
        },
        projectsCrudEnd(state) {
            state.updating = false;
            state.projects = []; 
        }
    },
});

export const { projectsList, projectsCrudStart, projectsCrudEnd } = addProject.actions;
export default addProject.reducer;

export const addProjectfuntion = (data) => async (dispatch) => {
    const url = 'project'
    try {
        dispatch(authStart());
        dispatch(projectsCrudStart());
        const response = await axios.post(url, data);
        dispatch(projectsCrudEnd());
        dispatch(authFinished());
    } catch (error) {
        dispatch(authFail(error));
        dispatch(
            showToaster({
                message: 'Unable to sign in. Please try again.',
            }),
        );
    }
};

export const editProject= (url, data) => async (dispatch) => {

    try {
        dispatch(authStart());
        const response = await axios.patch(url, data);
        dispatch(authFinished());
    } catch (error) {
        dispatch(authFail(error));
        dispatch(
            showToaster({
                message: 'Unable to sign in. Please try again.',
            }),
        );
    }
};

export const listProject = (url) => async (dispatch) => {
    try {
        dispatch(authStart());
        const response: any = await axios.get(url);
        dispatch(authFinished());
        const payload = {
            data: response.data,
            count: response.totalCount
        }
        dispatch(projectsList(payload ));
    } catch (error) {
        dispatch(authFail(error));
        dispatch(
            showToaster({
                message: 'Unable to sign in. Please try again.',
            }),
        );
        return error;
    }
};


export const deleteProject = (url, data) => async (dispatch) => {
    try {
        dispatch(authStart());
        await axios.delete(url, {data});
        dispatch(authFinished());
    } catch (error) {
        dispatch(authFail(error));
        dispatch(
            showToaster({
                message: 'Unable to sign in. Please try again.',
            }),
        );
        return error;
    }
};
