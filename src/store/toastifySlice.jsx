import { createSlice } from "@reduxjs/toolkit";

const toastifySlice = createSlice({
    name: "toastify",
    initialState: { toastEvent: "" },
    reducers:{
        handleDisplayToastify(state, action) {
          state.toastEvent = action.payload;
        },
        clearToastEvent(state) {
          state.toastEvent = "";
        }
    }
});

export const toastifyActions = toastifySlice.actions;

export const toastifyReducer = toastifySlice.reducer;