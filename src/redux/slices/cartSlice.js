import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  totalPrice: 0,
  items: [],
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addProductToCart(state, action) {
      const findItem = state.items.find((obj) => obj.id === action.payload.id);
      if (findItem) {
        findItem.count += 1;
      } else {
        state.items.push({ ...action.payload, count: 1 });
      }
      state.totalPrice += action.payload.price;
      // state.totalPrice = state.items.reduce((sum, item) => sum + item.price * item.count, 0);
    },

    deleteProductFromCart(state, action) {
      const findItem = state.items.find((item) => item.id === action.payload);

      if (!findItem) return; // Защита от несуществующего товара

      state.totalPrice -= findItem.price;

      if (findItem.count > 1) {
        findItem.count -= 1;
      } else {
        state.items = state.items.filter((item) => item.id !== action.payload);
      }
    },

    removeAllPizzasById(state, action) {
      const findItem = state.items.find((item) => item.id === action.payload);

      if (!findItem) return; // Защита от несуществующего товара

      state.totalPrice -= findItem.price * findItem.count;

      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    clearCart(state) {
      state.items = [];
      state.totalPrice = 0;
    },
  },
});

export const selectCart = (state) => state.cart;

export const selectCartItemById = (id) => (state) => state.cart.items.find((obj) => obj.id === id);

// Action creators are generated for each case reducer function
export const { addProductToCart, deleteProductFromCart, removeAllPizzasById, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
