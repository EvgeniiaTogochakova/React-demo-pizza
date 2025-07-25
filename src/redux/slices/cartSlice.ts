import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { CartItemWithoutCount } from '../../components/PizzaBlock';

export interface ICartItem {
  count: number;
  id: string;
  imageUrl: string;
  price: number;
  size: number;
  title: string;
  type: string;
}

interface ICartState {
  totalPrice: number;
  items: ICartItem[];
}

const initialState: ICartState = {
  totalPrice: 0,
  items: [],
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addProductToCart(state, action: PayloadAction<CartItemWithoutCount>) {
      const findItem = state.items.find((obj) => obj.id === action.payload.id);
      if (findItem) {
        findItem.count += 1;
      } else {
        state.items.push({ ...action.payload, count: 1 });
      }
      state.totalPrice += action.payload.price;
      // state.totalPrice = state.items.reduce((sum, item) => sum + item.price * item.count, 0);
    },

    deleteProductFromCart(state, action: PayloadAction<string>) {
      const findItem = state.items.find((item) => item.id === action.payload);

      if (!findItem) return; // Защита от несуществующего товара

      state.totalPrice -= findItem.price;

      if (findItem.count! > 1) {
        findItem.count! -= 1;
      } else {
        state.items = state.items.filter((item) => item.id !== action.payload);
      }
    },

    removeAllPizzasById(state, action: PayloadAction<string>) {
      const findItem = state.items.find((item) => item.id === action.payload);

      if (!findItem) return; // Защита от несуществующего товара

      state.totalPrice -= findItem.price * findItem.count!;

      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    clearCart(state) {
      state.items = [];
      state.totalPrice = 0;
    },
  },
});

export const selectCart = (state: RootState) => state.cart;

export const selectCartItemById = (id: string) => (state: RootState) =>
  state.cart.items.find((obj) => obj.id === id);

// Action creators are generated for each case reducer function
export const { addProductToCart, deleteProductFromCart, removeAllPizzasById, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
