import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ISort{
  name: string,
  sortProperty: string,
}

interface IFilterState{
  categoryId: number;
  sort:ISort;
  asc: boolean;
  currentPage: number;
}

// Для типизации action.payload в makeFilters
export interface IFiltersPayload {
  sort: ISort;
  asc: string; 
  currentPage: string;
  categoryId: string;
}

const initialState:IFilterState = {
  categoryId: 0,
  sort: { name: 'популярности', sortProperty: 'rating' },
  asc: false,
  currentPage: 1,
};

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    makeCategoryId(state, action:PayloadAction<number>) {
      state.categoryId = action.payload;
    },
    makeSort(state, action:PayloadAction<ISort>) {
      state.sort = action.payload;
    },
    toggleAsc(state) {
      state.asc = !state.asc;
    },
    makeCurrentPage(state, action:PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    makeFilters(state, action:PayloadAction<IFiltersPayload>) {
      state.sort = action.payload.sort;
      state.asc = JSON.parse(action.payload.asc);
      state.currentPage = Number(action.payload.currentPage);
      state.categoryId = Number(action.payload.categoryId);
    },
  },
});

// Action creators are generated for each case reducer function
export const { makeCategoryId, makeSort, toggleAsc, makeCurrentPage, makeFilters  } = filterSlice.actions;

export default filterSlice.reducer;
