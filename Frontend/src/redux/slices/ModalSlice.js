import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    modalState :  false
}
export const ModalSlice = createSlice({
    name: "modal",
    initialState,
    reducers: {
        //modalClose should be called anytime you want to close a modal or let any object to be displayed
        //and it can be accessed anywhere in the app
        modalClose: (state, action) => {
            if(state.modalState){
                state.modalState = action.payload;
            }
        },
        //modalOpen should be called when you want to open a modal or let any object to be closed 
        // as it can be accessed globally in the app as well
        modalOpen: (state, action) => {
            state.modalState = action.payload
        }
    }
});


export const {modalClose, modalOpen} = ModalSlice.actions;
export default ModalSlice.reducer;
