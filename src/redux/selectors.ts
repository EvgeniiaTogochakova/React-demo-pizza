import { createSelector } from '@reduxjs/toolkit';
import { RootState } from './store';
import { ICartItem, ICartState } from './slices/cartSlice';
import { IFilterState, ISort } from './slices/filterSlice';
import { IPizzaOneState } from './slices/pizzaOneSlice';
import { IPizzasState } from './slices/pizzasSlice';
import { ISearchState } from './slices/searchSlice';

const selectCart = (state: RootState): ICartState => state.cart;

export const selectItems = (state:RootState):ICartItem[]=>selectCart(state).items;

export const selectTotalPrice = (state:RootState):number=>selectCart(state).totalPrice;

export const selectTotalQuantity = createSelector([selectCart], (cart): number =>
  cart.items.reduce((sum, item) => sum + item.count, 0),
);

// export const selectCartItemById = (id: string) => (state: RootState) =>
//   state.cart.items.find((obj) => obj.id === id);

export const selectCartItemById = (id: string) =>
  createSelector([selectItems], (items): ICartItem | undefined =>
    items.find((item) => item.id === id),
  );

export const selectFilter = (state:RootState):IFilterState=>state.filter;

export const selectCategoryId = (state:RootState):number=>selectFilter(state).categoryId;

export const selectSort = (state:RootState):ISort=>selectFilter(state).sort;

export const selectAsc = (state: RootState): boolean => selectFilter(state).asc;

export const selectCurrentPage = (state: RootState): number => selectFilter(state).currentPage;

export const selectPizzaOne = (state: RootState): IPizzaOneState => state.pizzaOne;

export const selectPizzas = (state: RootState): IPizzasState => state.pizzas;

export const selectSearchValue =(state: RootState): string => state.search.searchValue;
