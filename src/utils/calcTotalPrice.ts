import { ICartItem } from '../redux/slices/cartSlice';

const calcTotalPrice = (items:ICartItem[]) => {
  return items.reduce((sum, item) => sum + item.price * item.count, 0);
}

export default calcTotalPrice;