import React, { useRef } from 'react';
import qs from 'qs';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Categories from '../components/Categories';
import Sort, { list } from '../components/Sort';
import { Skeleton } from '../components/PizzaBlock/Skeleton';
import PizzaBlock from '../components/PizzaBlock';
import Pagination from '../components/Pagination';
import { IFilterState, makeCurrentPage, makeFilters } from '../redux/slices/filterSlice';
import { fetchPizzas } from '../redux/slices/pizzasSlice';
import { RootState, AppDispatch } from '../redux/store';
import { selectFilter, selectPizzas, selectSearchValue } from '../redux/selectors';

const itemsPerPage = 4;

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const isMounted = useRef<Boolean>(false);

  const isSearch = useRef<Boolean>(false);

  // const { items, totalCount, isLoading, error } = useSelector((state: RootState) => state.pizzas);
  const { items, totalCount, isLoading, error } = useSelector(selectPizzas);


  // const { categoryId, sort, asc, currentPage } = useSelector((state: RootState) => state.filter);
  const { categoryId, sort, asc, currentPage } = useSelector(selectFilter);

  // const { searchValue } = useSelector((state: RootState) => state.search);
  const searchValue  = useSelector(selectSearchValue);

  const prevFilters = React.useRef({ categoryId, searchValue });

  // оценивает, стоит ли изменять данные в хранилище
  React.useEffect(() => {
    if (window.location.search) {
      const params = qs.parse(window.location.search.substring(1));

      const sort = list.find((obj) => obj.sortProperty === params.sort) || {
        name: 'популярности',
        sortProperty: 'rating',
      };

      dispatch(makeFilters({ ...params, sort } as IFilterState));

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
      console.log('params из getItems', params);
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

  const renderedPizzas = items.map((pizzaObj) => <PizzaBlock key={pizzaObj.id} {...pizzaObj} />);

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
