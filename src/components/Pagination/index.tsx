// import { ReactPaginateProps } from 'react-paginate';
import ReactPaginate from 'react-paginate';
import styles from './Pagination.module.scss';

import { useDispatch } from 'react-redux';
import { makeCurrentPage } from '../../redux/slices/filterSlice';
import { AppDispatch } from '../../redux/store';
import { JSX } from 'react';


interface IPaginateProps {
  pageCount: number;
}

// function Pagination({ pageCount }: ReactPaginateProps): JSX.Element {
// function Pagination({ pageCount }:IPaginateProps): JSX.Element {
export const Pagination: React.FC<IPaginateProps>=({pageCount})=> {
  const dispatch = useDispatch<AppDispatch>();
  return (
    <ReactPaginate
      className={styles.root}
      breakLabel="..."
      previousLabel="<"
      nextLabel=">"
      // onPageChange={(event) => onChangePage(event.selected+1)}
      onPageChange={(event) => dispatch(makeCurrentPage(event.selected + 1))}
      pageRangeDisplayed={4}
      pageCount={pageCount}
      renderOnZeroPageCount={null}
    />
  );
}

