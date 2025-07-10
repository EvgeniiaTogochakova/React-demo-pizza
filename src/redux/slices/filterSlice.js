import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  categoryId: 0,
  sort: { name: 'популярности', sortProperty: 'rating' },
  asc: false,
  currentPage: 1,
};

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    makeCategoryId(state, action) {
      state.categoryId = action.payload;
    },
    makeSort(state, action) {
      state.sort = action.payload;
    },
    toggleAsc(state) {
      state.asc = !state.asc;
    },
    makeCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { makeCategoryId, makeSort, toggleAsc, makeCurrentPage } = filterSlice.actions;

export default filterSlice.reducer;
