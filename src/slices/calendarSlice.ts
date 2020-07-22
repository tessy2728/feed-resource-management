import { createSlice } from '@reduxjs/toolkit';
import moment from 'moment';

import { UserAuth } from '../core/model/user.model';
import { getAccessToken, getUserName, setUserSession, removeUserSession } from '../core/utils/sessionHandler';
import axios from '../core/axios/index';
import { showToaster } from './toasterSlice';

const accessToken = getAccessToken();
const initialState = {
    loading: false,
    eventGroups: '',
    events: [],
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
        getCalendarEvents(state, action) {
            state.loading = false;
            const eventList = action.payload.data.events.map((event) => {
                return {
                    ...event,
                    start: new Date(moment(event.startTime).utc().format('MM/DD/YYYY HH:mm:ss')),
                    end: new Date(moment(event.startTime).utc().format('MM/DD/YYYY HH:mm:ss')),
                };
            });
            state.events = eventList;
        },
        getCalendarDataEnd(state: any, action) {
            state.loading = false;
        },
    },
});

export const {
    getCalendarDataStart,
    setCalendarEventSuccess,
    getCalendarEvents,
    getCalendarDataEnd,
} = calendar.actions;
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
export const getCalendarEventList = (data) => async (dispatch) => {
    try {
        dispatch(getCalendarDataStart());
        const response = await axios.get(`event?startTime=${data.startTime}&endTime=${data.endTime}&type=${data.type}`);
        dispatch(getCalendarEvents({ ...response }));
    } catch (error) {
        dispatch(
            showToaster({
                message: 'Unable to get events',
            }),
        );
    }
};
