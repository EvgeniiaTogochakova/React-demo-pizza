import './scss/app.scss';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import MainLayout from './layouts/MainLayout';
import { JSX } from 'react';
import { lazyLoad } from './utils/loadable';

const Cart = lazyLoad(() => import(/*webpackChunkName:"Cart"*/ './pages/Cart'));
const FullPizza = lazyLoad(() => import(/*webpackChunkName:"FullPizza"*/ './pages/FullPizza'));

function App(): JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="cart" element={<Cart />} />
        <Route path="pizzas/:id" element={<FullPizza />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
