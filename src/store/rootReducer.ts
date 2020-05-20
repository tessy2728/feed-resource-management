import { combineReducers } from '@reduxjs/toolkit';

import { DefaultStore } from '../core/model/store.model';
import userReducer from '../slices/userSlice';
import toasterReducer from '../slices/toasterSlice';
import authReducer from '../slices/authSlice';

const reducerList: DefaultStore = {
    user: userReducer,
    toaster: toasterReducer,
    auth: authReducer,
};

const rootReducer = combineReducers(reducerList);

export default rootReducer;
