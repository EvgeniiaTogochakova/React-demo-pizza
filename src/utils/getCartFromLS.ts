import { ICartItem, ICartState } from '../redux/slices/cartSlice';
import calcTotalPrice from './calcTotalPrice';

export const getCartFromLS = (): ICartState => {
  const data = localStorage.getItem('cart');

  const items = data ? JSON.parse(data)  : [];
  const totalPrice = calcTotalPrice(items);

  return {
    items: items as ICartItem[],
    totalPrice,
  };
};
