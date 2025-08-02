import React, { JSX } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ISort, makeSort, toggleAsc } from '../redux/slices/filterSlice';
import { AppDispatch, RootState } from '../redux/store';
import { selectAsc, selectSort } from '../redux/selectors';

export const list: ISort[] = [
  { name: 'популярности', sortProperty: 'rating' },
  { name: 'цене', sortProperty: 'price' },
  { name: 'алфавиту', sortProperty: 'title' },
];

// function Sort(): JSX.Element {
export const Sort: React.FC = React.memo(() => {
  const dispatch = useDispatch<AppDispatch>();

  // const { sort, asc } = useSelector((state: RootState) => state.filter);
  const sort = useSelector(selectSort);
  const asc = useSelector(selectAsc);

  const sortRef = React.useRef<HTMLDivElement>(null);
  const [open, setOpen] = React.useState(false);

  const sortHandler = (object: ISort) => {
    dispatch(makeSort(object));
    setOpen(false);
  };

  React.useEffect(() => {
    const popupCloser = (event: MouseEvent) => {
      if (sortRef.current && !event.composedPath().includes(sortRef.current)) {
        setOpen(false);
      }
    };
    document.body.addEventListener('click', popupCloser);

    return () => document.body.removeEventListener('click', popupCloser);
  }, []);

  return (
    <div ref={sortRef} className="sort">
      <div className="sort__label">
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10 5C10 5.16927 9.93815 5.31576 9.81445 5.43945C9.69075 5.56315 9.54427 5.625 9.375 5.625H0.625C0.455729 5.625 0.309245 5.56315 0.185547 5.43945C0.061849 5.31576 0 5.16927 0 5C0 4.83073 0.061849 4.68424 0.185547 4.56055L4.56055 0.185547C4.68424 0.061849 4.83073 0 5 0C5.16927 0 5.31576 0.061849 5.43945 0.185547L9.81445 4.56055C9.93815 4.68424 10 4.83073 10 5Z"
            fill="#2C2C2C"
          />
        </svg>
        <b>Сортировка&nbsp;по&nbsp;:</b>

        <span onClick={() => setOpen(!open)}>{sort.name}</span>
        <span
          style={{ marginLeft: 10, color: 'black', fontSize: 24 }}
          // onClick={() => onChangeAsc(!asc)}>
          onClick={() => dispatch(toggleAsc())}>
          {asc ? '↑' : '↓'}
        </span>
      </div>

      {open && (
        <div className="sort__popup">
          <ul>
            {list.map((obj, i) => (
              <li
                key={i}
                // onClick={() => sortHandler(i)}
                onClick={() => sortHandler(obj)}
                className={sort.name === obj.name ? 'active' : ''}>
                {/* {item} */}
                {obj.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
});

export default React.memo(Sort);
