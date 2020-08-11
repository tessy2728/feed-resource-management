import { createSlice } from '@reduxjs/toolkit';

import { UserAuth } from '../core/model/user.model';
import { getAccessToken, getUserName, setUserSession, removeUserSession } from '../core/utils/sessionHandler';
import fetch, { postRequestHandler } from '../core/interceptor';
import { showToaster } from './toasterSlice';

const accessToken = getAccessToken();
const initialState: UserAuth = {
    name: getUserName() || '',
    accessToken: accessToken || '',
    isSignedIn: Boolean(accessToken),
    loading: false,
};

const session = createSlice({
    name: 'user',
    initialState,
    reducers: {
        getSessionStart(state) {
            state.loading = true;
        },
        getLoginSuccess(state, action) {
            const { name, token } = action.payload;
            state.name = name;
            state.accessToken = token;
            state.isSignedIn = true;
            setUserSession({ name, accessToken: token });
        },
        getLogoutSuccess(state) {
            state.name = '';
            state.accessToken = '';
            state.isSignedIn = false;
            removeUserSession();
        },
    },
});

export const { getSessionStart, getLoginSuccess, getLogoutSuccess } = session.actions;
export default session.reducer;

export const signIn = ({ username, password }) => async (dispatch) => {
    try {
        dispatch(getSessionStart());

        const body = { username, password };
        const options = postRequestHandler(body);
        //Replace with API
        const response = await fetch('/login/', options);

        dispatch(getLoginSuccess({ ...response }));
    } catch (error) {
        dispatch(
            showToaster({
                message: 'Unable to sign in. Please try again.',
            }),
        );
    }
};

export const logout = () => async (dispatch, getState) => {
    dispatch(getLogoutSuccess());
    dispatch(showToaster({ message: 'Sign out successful' }));

    try {
        const token = getState().session.token;

        await fetch('/logout/', {
            headers: { Authorization: `Token ${token}` },
        });
    } catch (error) {}
};
