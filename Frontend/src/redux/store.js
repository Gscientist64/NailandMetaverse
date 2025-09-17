import { configureStore } from "@reduxjs/toolkit";
import modalReducer from "./slices/ModalSlice";
import clipBoardReducer from "./slices/ClipboardSlice";
import filterReducer from "./slices/FilterSlice";
import authReducer from "./slices/authSlice"; // 👈 add this

export const store = configureStore({
  reducer: {
    modal: modalReducer,
    clipboardSlice: clipBoardReducer,
    filterSlice: filterReducer,
    auth: authReducer, // 👈 add this
  },
});
