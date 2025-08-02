import { Link } from 'react-router-dom';
import cartEmptyImg from '../assets/img/empty-cart.png';
import { JSX } from 'react';

// function CartEmpty(): JSX.Element {
export const CartEmpty: React.FC=()=> {
  return (
    <div className="cart cart--empty">
      <h2>
        Корзина пустая <br />
        😕
      </h2>
      <p>
        Вероятней всего, <br />
        вы не заказывали ещё пиццу.
        <br />
        Для того, чтобы заказать пиццу, <br />
        перейдите на главную страницу.
      </p>
      <img src={cartEmptyImg} alt="Empty cart" />
      <Link to="/" className="button button--black">
        <span>Вернуться назад</span>
      </Link>
    </div>
  );
}

