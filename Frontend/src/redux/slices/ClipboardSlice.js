import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    copyData : 'no-link'
}

export const ClipboardSlice = createSlice({
    name: "clipboardSlice",
    initialState,
    reducers: {
        onCopy: async (state, action) => {
            await navigator.clipboard.writeText(action.payload);
            state.copyData = state.copyData;
        }
    }
})

export const { onCopy } = ClipboardSlice.actions;
export default ClipboardSlice.reducer;