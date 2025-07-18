import React, { useRef } from 'react';
import qs from 'qs';
import { Link, useNavigate } from 'react-router-dom';

import { useDispatch, useSelector } from 'react-redux';
import Categories from '../components/Categories';
import Sort, { list } from '../components/Sort';
import { Skeleton } from '../components/PizzaBlock/Skeleton';
import PizzaBlock from '../components/PizzaBlock';
import Pagination from '../components/Pagination';
import { makeCurrentPage, makeFilters } from '../redux/slices/filterSlice';
import { fetchPizzas } from '../redux/slices/pizzasSlice';

const itemsPerPage = 4;

export const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isMounted = useRef(false);

  const isSearch = useRef(false);

  const { items, totalCount, isLoading, error } = useSelector((state) => state.pizzas);

  const { categoryId, sort, asc, currentPage } = useSelector((state) => state.filter);

  const { searchValue } = useSelector((state) => state.search);

  const prevFilters = React.useRef({ categoryId, searchValue });

  // оценивает, стоит ли изменять данные в хранилище
  React.useEffect(() => {
    if (window.location.search) {
      const params = qs.parse(window.location.search.substring(1));

      const sort = list.find((obj) => obj.sortProperty === params.sort);

      dispatch(makeFilters({ ...params, sort }));

      isSearch.current = true;
    }
  }, []);

  // тут идет запрос на бэкенд
  React.useEffect(() => {
    window.scrollTo(0, 0);
    // Определяем, изменились ли критические фильтры (категория/поиск)
    const criticalFiltersChanged =
      prevFilters.current.categoryId !== categoryId ||
      prevFilters.current.searchValue !== searchValue;

    // Если это не первый рендер и критичные фильтры изменились - сбрасываем страницу
    if (isMounted.current && criticalFiltersChanged) {
      dispatch(makeCurrentPage(1));
    }
    const getItems = async () => {
      const params = {
        categoryId,
        sort,
        asc,
        searchValue,
        currentPage,
        limit: itemsPerPage,
      };
      dispatch(fetchPizzas(params));
    };

    if (!isSearch.current) {
      getItems();
    }

    isSearch.current = false;
  }, [categoryId, sort, asc, searchValue, currentPage]);

  //заполняет адресную строку браузера
  React.useEffect(() => {
    if (isMounted.current) {
      const queryString = qs.stringify({
        categoryId,
        sort: sort.sortProperty,
        asc,
        currentPage,
      });
      navigate(`?${queryString}`);
    }

    isMounted.current = true;
  }, [categoryId, sort, asc, currentPage]);

  // Рассчитываем количество страниц на клиенте
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const skeletons = [...new Array(6)].map((_, i) => <Skeleton key={i} />);

  const renderedPizzas = items.map((pizzaObj) => (
    <Link to={`/pizzas/${pizzaObj.id}`} style={{ display: 'block' }}>
      <PizzaBlock key={pizzaObj.id} {...pizzaObj} />
    </Link>
  ));

  return (
    <>
      <div className="content__top">
        <Categories />
        <Sort />
      </div>
      <h2 className="content__title">Все пиццы</h2>
      {error && <p className="content__error--info">{error}</p>}
      <div className="content__items">
        {isLoading ? (
          skeletons
        ) : renderedPizzas.length > 0 ? (
          renderedPizzas
        ) : (
          <div className="content__error--info">
            Ничего&nbsp;не&nbsp;найдено&nbsp;по&nbsp;запросу{' '}
            <span>{searchValue ? `'${searchValue}'` : ''}</span>
          </div>
        )}
      </div>
      <Pagination pageCount={totalPages} />
    </>
  );
};
