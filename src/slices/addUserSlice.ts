import axios from '../core/axios/index';
import { createSlice, createAction } from '@reduxjs/toolkit';
import { showToaster } from './toasterSlice';
import { authStart, authFinished, authFail } from './authSlice';

const initialState = {
    users: [],
    count: 0
};

const addUser = createSlice({
    name: 'user',
    initialState,
    reducers: {
        usersList(state: any, action) {
            state.users = state.users.concat(action.payload.data);
            state.count = action.payload.count
        },
    },
});

export const { usersList } = addUser.actions;
export default addUser.reducer;

export const addUserfuntion = (url, data) => async (dispatch) => {
    try {
        dispatch(authStart());
        const response = await axios.post(url, data);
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

export const editUserfuntion = (url, data) => async (dispatch) => {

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

export const listUserfuntion = (url) => async (dispatch) => {
    try {
        dispatch(authStart());
        const response: any = await axios.get(url);
        dispatch(authFinished());
        const payload = {
            data: response.data,
            count: response.totalCount
        }
        dispatch(usersList(payload ));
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
