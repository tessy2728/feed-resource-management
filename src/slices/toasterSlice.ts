import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    message: '',
    show: false,
    type: '',
};

const toaster = createSlice({
    name: 'toaster',
    initialState,
    reducers: {
        showToaster(state, action) {
            state.message = action.payload.message;
            state.show = true;
            state.type = action.payload.type || '';
        },
        hideToaster(state) {
            state.message = '';
            state.show = false;
            state.type = '';
        },
    },
});

export const { showToaster, hideToaster } = toaster.actions;
export default toaster.reducer;
