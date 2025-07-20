import { configureStore } from '@reduxjs/toolkit'
import filter from './slices/filterSlice';
import cart from './slices/cartSlice';
import pizzas from './slices/pizzasSlice';
import search from './slices/searchSlice';
import pizzaOne from './slices/pizzaOneSlice'

export const store = configureStore({
  reducer: { filter, cart, pizzas, search, pizzaOne },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;