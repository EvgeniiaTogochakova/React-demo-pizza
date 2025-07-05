import React from 'react';
import Categories from '../components/Categories';
import Sort from '../components/Sort';
import { Skeleton } from '../components/PizzaBlock/Skeleton';
import PizzaBlock from '../components/PizzaBlock';
import { fetcher } from '../utils/fetcher';
import Pagination from '../components/Pagination';
import { SearchContext } from '../App';

const itemsPerPage = 4;

export const Home = () => {
  const { searchValue } = React.useContext(SearchContext);

  const [pizzas, setPizzas] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [categoryId, setCategoryId] = React.useState(0);
  const [sortType, setSortType] = React.useState({ name: 'популярности', sortProperty: 'rating' });
  const [asc, setAsc] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [totalCount, setTotalCount] = React.useState(0); // Общее количество пицц

  React.useEffect(() => {
    const getItems = async () => {
      setIsLoading(true);
      try {
        const response = await fetcher.get({
          categoryId,
          sortType,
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

    getItems();
    window.scrollTo(0, 0);
  }, [categoryId, sortType, asc, searchValue, currentPage]);

  // Рассчитываем количество страниц на клиенте
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const skeletons = [...new Array(6)].map((_, i) => <Skeleton key={i} />);

  const renderedPizzas = pizzas
    // .filter((item) => item.title.toLowerCase().includes(searchValue.toLowerCase()))
    .map((pizzaObj) => <PizzaBlock key={pizzaObj.id} {...pizzaObj} />);

  return (
    <>
      <div className="content__top">
        <Categories value={categoryId} onChangeCategory={(i) => setCategoryId(i)} />
        <Sort
          value={sortType}
          onChangeSort={(y) => setSortType(y)}
          asc={asc}
          onChangeAsc={(z) => setAsc(z)}
        />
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
      <Pagination onChangePage={(number) => setCurrentPage(number)} pageCount={totalPages} />
    </>
  );
};
