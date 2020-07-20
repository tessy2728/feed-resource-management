import { createSlice } from '@reduxjs/toolkit';

import { UserAuth } from '../core/model/user.model';
import { getAccessToken, getUserName, setUserSession, removeUserSession } from '../core/utils/sessionHandler';
import axios from '../core/axios/index';
import { showToaster } from './toasterSlice';

const accessToken = getAccessToken();
const initialState = {
    loading: false,
    eventGroups: '',
};

const calendar = createSlice({
    name: 'calendar',
    initialState,
    reducers: {
        getCalendarDataStart(state) {
            state.loading = true;
        },
        setCalendarEventSuccess(state, action) {
            state.eventGroups = action.payload.data;
            state.loading = false;
        },
        getCalendarDataEnd(state: any, action) {
            state.loading = false;
        },
    },
});

export const { getCalendarDataStart, setCalendarEventSuccess, getCalendarDataEnd } = calendar.actions;
export default calendar.reducer;

export const setCalendarEvent = (data) => async (dispatch) => {
    try {
        dispatch(getCalendarDataStart());
        const response = await axios.post('event', data);
        dispatch(setCalendarEventSuccess({ ...response }));
    } catch (error) {
        dispatch(
            showToaster({
                message: 'Unable to create event',
            }),
        );
    }
};
