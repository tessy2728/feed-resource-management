import axios from '../core/axios/index';
import { createSlice, createAction } from '@reduxjs/toolkit';
import { showToaster } from './toasterSlice';
import { authStart, authFinished, authFail  } from './authSlice'


const addUser = createAction(
    'add_user',
)


export const addUserfuntion = (  url, data ) => async (dispatch) => {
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