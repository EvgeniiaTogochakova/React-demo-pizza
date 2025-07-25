import { useSelector, useDispatch } from 'react-redux';
import { makeCategoryId } from '../redux/slices/filterSlice';
import { AppDispatch, RootState } from '../redux/store';
import { JSX } from 'react';

const categories: string[] = ['Все', 'Мясные', 'Вегетарианская', 'Гриль', 'Острые', 'Закрытые'];

function Categories(): JSX.Element {
  const { categoryId } = useSelector((state: RootState) => state.filter);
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
}

export default Categories;
