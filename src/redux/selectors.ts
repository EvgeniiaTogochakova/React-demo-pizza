import { createSelector } from '@reduxjs/toolkit';
import { RootState } from './store';
import { ICartItem, ICartState } from './slices/cartSlice';

const selectCart = (state: RootState):ICartState => state.cart;

export const selectItems = createSelector([selectCart], (cart):ICartItem[] => cart.items);

export const selectTotalPrice = createSelector([selectCart], (cart):number => cart.totalPrice);

export const selectTotalQuantity = createSelector([selectCart], (cart):number =>
  cart.items.reduce((sum, item) => sum + item.count, 0),
);

// export const selectCartItemById = (id: string) => (state: RootState) =>
//   state.cart.items.find((obj) => obj.id === id);

export const selectCartItemById = (id: string) =>
  createSelector([selectItems], (items):ICartItem|undefined => items.find((item) => item.id === id));
