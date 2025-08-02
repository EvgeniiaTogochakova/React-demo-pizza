import { useSelector, useDispatch } from 'react-redux';
import { makeCategoryId } from '../redux/slices/filterSlice';
import { AppDispatch } from '../redux/store';
import React, { JSX } from 'react';
import { selectCategoryId } from '../redux/selectors';

const categories: string[] = ['Все', 'Мясные', 'Вегетарианская', 'Гриль', 'Острые', 'Закрытые'];

// function Categories(): JSX.Element {
export const Categories: React.FC = React.memo(() => {
  const categoryId = useSelector(selectCategoryId);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="categories">
      <ul>
        {categories.map((name, index) => (
          <li
            key={index}
            onClick={() => dispatch(makeCategoryId(index))}
            className={categoryId === index ? 'active' : ''}>
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
});
