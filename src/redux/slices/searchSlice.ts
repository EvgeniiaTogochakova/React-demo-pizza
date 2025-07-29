import { createSlice } from '@reduxjs/toolkit';

export interface ISearchState {
  searchValue: string;
}

export const initialState:ISearchState = {
  searchValue: '',
};

export const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    makeSearchValue(state, action) {
      state.searchValue = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { makeSearchValue } = searchSlice.actions;

export default searchSlice.reducer;
