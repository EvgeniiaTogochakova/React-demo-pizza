import React, { useRef } from 'react';
import qs from 'qs';
import { useNavigate } from 'react-router-dom';

import { useDispatch, useSelector } from 'react-redux';
import Categories from '../components/Categories';
import Sort, { list } from '../components/Sort';
import { Skeleton } from '../components/PizzaBlock/Skeleton';
import PizzaBlock from '../components/PizzaBlock';
import { fetcher } from '../utils/fetcher';
import Pagination from '../components/Pagination';
import { SearchContext } from '../App';
import { makeFilters } from '../redux/slices/filterSlice';

const itemsPerPage = 4;

export const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isMounted = useRef(false);

  const isSearch = useRef(false);

  const { categoryId, sort, asc, currentPage } = useSelector((state) => state.filter);

  const { searchValue } = React.useContext(SearchContext);

  const [pizzas, setPizzas] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);

  const [totalCount, setTotalCount] = React.useState(0); // Общее количество пицц

  console.log('сейчас isSearch', isSearch);


  // оценивает, стоит ли изменять данные в хранилище
  React.useEffect(() => {
    if (window.location.search) {
      console.log('в начале первого useEffect isSearch', isSearch);
      const params = qs.parse(window.location.search.substring(1));
      console.log(params);

      const sort = list.find((obj) => obj.sortProperty === params.sort);
      console.log(sort);

      console.log({ ...params, sort });

      dispatch(makeFilters({ ...params, sort }));

      isSearch.current = true;
      console.log('в конце первого useEffect isSearch', isSearch);
    }
  }, []);


  // тут идет запрос на бэкенд
  React.useEffect(() => {
    console.log('в начале fetch useEffect isSearch', isSearch);
    window.scrollTo(0, 0);

    const getItems = async () => {
      setIsLoading(true);
      try {
        const response = await fetcher.get({
          categoryId,
          sort,
          asc,
          searchValue,
          currentPage,
          limit: itemsPerPage,
        });

        setPizzas(response.items);
        setTotalCount(response.totalCount);
      } catch (error) {
        // Дополнительная страховка (если вдруг даже fetcher не справится с ошибкой)
        setPizzas([]);
        setTotalCount(0);
        console.error('Home useEffect error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (!isSearch.current) {
      getItems();
    }

    isSearch.current = false;
    console.log('в конце fetch useEffect isSearch', isSearch);
  }, [categoryId, sort, asc, searchValue, currentPage]);


  //заполняет адресную строку браузера
  React.useEffect(() => {
    console.log('в начале qs useEffect isSearch', isSearch);

    if (isMounted.current) {
      const queryString = qs.stringify({
        categoryId,
        sort: sort.sortProperty,
        asc,
        currentPage,
      });
      navigate(`?${queryString}`);
    }


    console.log('в конце qs useEffect isSearch', isSearch);

    isMounted.current=true;
  }, [categoryId, sort, asc, currentPage]);

  // Рассчитываем количество страниц на клиенте
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const skeletons = [...new Array(6)].map((_, i) => <Skeleton key={i} />);

  const renderedPizzas = pizzas
    // .filter((item) => item.title.toLowerCase().includes(searchValue.toLowerCase()))
    .map((pizzaObj) => <PizzaBlock key={pizzaObj.id} {...pizzaObj} />);

  return (
    <>
      <div className="content__top">
        <Categories />
        <Sort />
      </div>
      <h2 className="content__title">Все пиццы</h2>
      <div className="content__items">
        {isLoading ? (
          skeletons
        ) : renderedPizzas.length > 0 ? (
          renderedPizzas
        ) : (
          <div style={{ color: 'orangered', font: 20, textAlign: 'center' }}>
            Ничего&nbsp;не&nbsp;найдено&nbsp;по&nbsp;запросу{' '}
            <span style={{ borderRadius: 25, border: '2px solid red', padding: 4 }}>
              {searchValue ? `'${searchValue}'` : ''}
            </span>
          </div>
        )}
      </div>
      <Pagination pageCount={totalPages} />
    </>
  );
};
