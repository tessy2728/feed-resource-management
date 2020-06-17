import axios from '../core/axios/index';
import { createSlice, createAction } from '@reduxjs/toolkit';
import { showToaster } from './toasterSlice';
import { authStart, authFinished, authFail } from './authSlice';

const initialState = {
    loading: false,
    totalUsers: 0,
    allocatedUserCount: 0,
    unallocatedUserCount: 0,
    shadowUserCount: 0,
    projectCount: 0,
    splittedUserSkillCount: [],
    splittedAllocatedUserSkillCount: [],
    splittedUnAllocatedUserSkillCount: [],
    projectTechnologyCount: [],
};

const dashboard = createSlice({
    name: 'dashboard',
    initialState,
    reducers: {
        getDashboardDataStart(state) {
            state.loading = true;
        },
        getDashboardDataEnd(state: any, action) {
            state.loading = false;
            state.totalUsers = action.payload.totalUsers;
            state.allocatedUserCount = action.payload.allocatedUserCount;
            state.unallocatedUserCount = action.payload.unallocatedUserCount;
            state.projectCount = action.payload.projectCount;
            state.splittedAllocatedUserSkillCount = action.payload.splittedAllocatedUserSkillCount;
            state.splittedUnAllocatedUserSkillCount = action.payload.splittedUnAllocatedUserSkillCount;
            state.splittedUserSkillCount = action.payload.splittedUserSkillCount;
            state.projectTechnologyCount = action.payload.projectTechnologyCount;
            state.shadowUserCount = action.payload.shadowUserCount;
        },
    },
});

export const { getDashboardDataStart, getDashboardDataEnd } = dashboard.actions;

export const getDashboardData = () => async (dispatch) => {
    try {
        dispatch(authStart());
        dispatch(getDashboardDataStart());
        const response = await axios.get('dashboard');
        dispatch(getDashboardDataEnd(response.data));
        dispatch(authFinished());
    } catch (error) {
        dispatch(authFail(error));
        dispatch(
            showToaster({
                message: 'Unable to fetch dashboard data. Please try again.',
            }),
        );
    }
};

export default dashboard.reducer;
