import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    searchString : '',
    filterStatus : false,
    filterArray : []
}
export const FilterSlice = createSlice({
  name: "filterSlice",
  initialState,
  reducers: {
    filter: (state, action) => {
      const { searchString, filterArray } = action.payload;
      state.searchString = searchString;

      if (searchString === "") {
        state.filterStatus = false;
        state.filterArray = filterArray;
      } else {
        state.filterStatus = true;
        state.filterArray = filterArray.filter((terms) =>
          terms.name.toLowerCase().includes(searchString.toLowerCase())
        );
      }
    },
  },
});

export const {filter} =FilterSlice.actions;
export default FilterSlice.reducer;