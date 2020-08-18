import { combineReducers } from '@reduxjs/toolkit';

import { DefaultStore } from '../core/model/store.model';
import userReducer from '../slices/userSlice';
import toasterReducer from '../slices/toasterSlice';
import authReducer from '../slices/authSlice';
import userCrudReducer from '../slices/addUserSlice';
import componentCrudReducer from '../slices/addComponentSlice';
import projectReducer from '../slices/addProjectSlice';
import dashboardReducer from '../slices/dashboardSlice';

const reducerList: DefaultStore = {
    user: userReducer,
    toaster: toasterReducer,
    auth: authReducer,
    userCrud: userCrudReducer,
    componentCrud: componentCrudReducer,
    projectCrud: projectReducer,
    dashboard: dashboardReducer,
};

const rootReducer = combineReducers(reducerList);

export default rootReducer;
