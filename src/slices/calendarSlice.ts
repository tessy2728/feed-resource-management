import { createSlice } from '@reduxjs/toolkit';

import { UserAuth } from '../core/model/user.model';
import { getAccessToken, getUserName, setUserSession, removeUserSession } from '../core/utils/sessionHandler';
import axios from '../core/axios/index';
import { showToaster } from './toasterSlice';
import Api from '../core/config/apiUrls';
import { formatUtcDate } from '../core/utils/calendarHelper';

const accessToken = getAccessToken();
const initialState = {
    loading: false,
    skillset: [],
    events: Array(),
    selectedEvent: {},
    selectedView: 'month',
};

const calendar = createSlice({
    name: 'calendar',
    initialState,
    reducers: {
        getCalendarDataStart(state) {
            state.loading = true;
        },
        setCalendarEventSuccess(state, action) {
            state.loading = false;
            state.events.push({
                ...action.payload.data,
                startTime: formatUtcDate(action.payload.data.startTime),
                endTime: formatUtcDate(action.payload.data.endTime),
            });
        },
        updateEventSuccess(state, action) {
            state.loading = false;
            state.events = state.events.map((event) => {
                if (event.id === action.payload.data.id) {
                    return {
                        ...action.payload.data,
                        startTime: formatUtcDate(action.payload.data.startTime),
                        endTime: formatUtcDate(action.payload.data.endTime),
                    };
                }
                return event;
            });
        },
        deleteEventSuccess(state, action) {
            state.loading = false;
            state.events = state.events.filter((event) => event.id !== action.payload);
        },
        getCalendarEvents(state, action) {
            state.loading = false;
            const eventList = action.payload.data.events.map((event) => {
                return {
                    ...event,
                    startTime: formatUtcDate(event.startTime),
                    endTime: formatUtcDate(event.endTime),
                };
            });
            state.events = eventList;
            if (action.payload.selectedView !== 'agenda') {
                state.selectedView = action.payload.selectedView;
            }
        },
        setSkillset(state, action) {
            state.loading = false;
            state.skillset = action.payload.data;
        },
        setEventDetails(state, action) {
            state.loading = false;
            state.selectedEvent = {
                ...action.payload.data,
                startTime: formatUtcDate(action.payload.data.startTime),
                endTime: formatUtcDate(action.payload.data.endTime),
            };
        },
        clearSelectedEvent(state) {
            state.selectedEvent = {};
        },
        getCalendarDataEnd(state: any, action) {
            state.loading = false;
            state.eventGroups = action.payload.data;
        },
    },
});

export const {
    getCalendarDataStart,
    setCalendarEventSuccess,
    getCalendarEvents,
    getCalendarDataEnd,
    setSkillset,
    setEventDetails,
    deleteEventSuccess,
    updateEventSuccess,
    clearSelectedEvent,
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
export const editCalendarEvent = (data, id) => async (dispatch) => {
    try {
        dispatch(getCalendarDataStart());
        const response = await axios.patch('event/' + id, data);
        dispatch(updateEventSuccess({ ...response }));
    } catch (error) {
        dispatch(
            showToaster({
                message: 'Unable to update event',
            }),
        );
    }
};
export const deleteCalendarEvent = (id) => async (dispatch) => {
    try {
        dispatch(getCalendarDataStart());
        const response = await axios.delete('event/' + id);
        dispatch(deleteEventSuccess(id));
    } catch (error) {
        dispatch(
            showToaster({
                message: 'Unable to delete event',
            }),
        );
    }
};
export const getCalendarEventList = (data) => async (dispatch) => {
    try {
        dispatch(getCalendarDataStart());
        const response = await axios.get(`event?startTime=${data.startTime}&endTime=${data.endTime}&type=${data.type}`);
        dispatch(
            getCalendarEvents({
                ...response,
                selectedView: data.type,
            }),
        );
    } catch (error) {
        dispatch(
            showToaster({
                message: 'Unable to get events',
            }),
        );
    }
};
export const getSkillset = () => async (dispatch) => {
    try {
        dispatch(getCalendarDataStart());
        const response = await axios.get(Api.skillsetWithoutSearchParam);
        dispatch(setSkillset({ ...response }));
    } catch (error) {
        dispatch(
            showToaster({
                message: 'Unable to get skills',
            }),
        );
    }
};

export const getEventDetails = (id) => async (dispatch) => {
    try {
        dispatch(getCalendarDataStart());
        const response = await axios.get('event/' + id);
        dispatch(setEventDetails({ ...response }));
    } catch (error) {
        dispatch(
            showToaster({
                message: 'Unable to get skills',
            }),
        );
    }
};

export const resetSelectedEvent = () => async (dispatch) => {
    dispatch(clearSelectedEvent());
};
