// import { ReactPaginateProps } from 'react-paginate';
import ReactPaginate from 'react-paginate';
import styles from './Pagination.module.scss';

import { useDispatch, useSelector } from 'react-redux';
import { makeCurrentPage } from '../../redux/slices/filterSlice';
import { AppDispatch } from '../../redux/store';
import { selectCurrentPage } from '../../redux/selectors';

interface IPaginateProps {
  pageCount: number;
}

// function Pagination({ pageCount }: ReactPaginateProps): JSX.Element {
// function Pagination({ pageCount }:IPaginateProps): JSX.Element {
export const Pagination: React.FC<IPaginateProps> = ({ pageCount }) => {
  const dispatch = useDispatch<AppDispatch>();
  const currentPage = useSelector(selectCurrentPage);

  // Защита от невалидных значений
  if (pageCount <= 0) return null; // Не рендерить пагинацию, если страниц нет

  return (
    <ReactPaginate
      className={styles.root}
      breakLabel="..."
      previousLabel="<"
      nextLabel=">"
      // onPageChange={(event) => onChangePage(event.selected+1)}
      onPageChange={(event) => dispatch(makeCurrentPage(event.selected + 1))}
      pageCount={pageCount}
      forcePage={currentPage - 1}
      renderOnZeroPageCount={null}
    />
  );
};
