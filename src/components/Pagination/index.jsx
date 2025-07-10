import ReactPaginate from 'react-paginate';
import styles from './Pagination.module.scss';

import { useDispatch } from 'react-redux';
import { makeCurrentPage } from '../../redux/slices/filterSlice';

function Pagination({ pageCount }) {
  const dispatch = useDispatch();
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

export default Pagination;
