import { combineReducers } from '@reduxjs/toolkit';

import { DefaultStore } from '../core/model/store.model';
import userReducer from '../slices/userSlice';
import toasterReducer from '../slices/toasterSlice';
import authReducer from '../slices/authSlice';
import userCrudReducer from '../slices/addUserSlice';
import projectReducer from '../slices/addProjectSlice';
import dashboardReducer from '../slices/dashboardSlice';
import calendarReducer from '../slices/calendarSlice';

const reducerList: DefaultStore = {
    user: userReducer,
    toaster: toasterReducer,
    auth: authReducer,
    userCrud: userCrudReducer,
    projectCrud: projectReducer,
    dashboard: dashboardReducer,
    calendar: calendarReducer,
};

const rootReducer = combineReducers(reducerList);

export default rootReducer;
