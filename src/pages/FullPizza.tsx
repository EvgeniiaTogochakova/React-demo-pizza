import React, { JSX } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { clearIdError, fetchPizzaOne, makeIdError } from '../redux/slices/pizzaOneSlice';
import PizzaBlock from '../components/PizzaBlock';
import { Skeleton } from '../components/PizzaBlock/Skeleton';
import { isValidId } from '../utils/validate';
import { AppDispatch } from '../redux/store';
import { selectPizzaOne } from '../redux/selectors';

function FullPizza(): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id } = useParams(); // Явно указываем тип параметра
  const { item, isLoading, error, idError } = useSelector(selectPizzaOne);

  console.log('ID from URL:', id);
  console.log('Current item:', item);

  React.useEffect(() => {
    if (!id) {
      dispatch(makeIdError('ID не указан'));
      return;
    }

    if (!isValidId(id)) {
      dispatch(makeIdError('Некорректный ID пиццы'));
      return;
    }
    dispatch(clearIdError());
    console.log('Dispatching fetchPizzaOne with id:', id);
    dispatch(fetchPizzaOne(id));
  }, [id, dispatch]);

  React.useEffect(() => {
    if (error || !item || idError) {
      const timer = setTimeout(() => navigate('/'), 3000);
      return () => clearTimeout(timer);
    }
  }, [error, item, idError, navigate]);

  if (idError) {
    return (
      <div className="container center content__error--info" style={{ margin: '100px auto' }}>
        {idError}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container center">
        <Skeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container center content__error--info" style={{ margin: '100px auto' }}>
        Ошибка: {error}
      </div>
    );
  }

  if (!item) {
    return (
      <div className="container center content__error--info" style={{ margin: '100px auto' }}>
        Пицца не найдена
      </div>
    );
  }

  return (
    <div className="container center">
      <PizzaBlock {...item} />
    </div>
  );
}

export default FullPizza;
