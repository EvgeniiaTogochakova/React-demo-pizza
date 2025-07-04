import ReactPaginate from 'react-paginate';
import styles from './Pagination.module.scss';

function Pagination({onChangePage, pageCount}) {
  return (
    <ReactPaginate
      className={styles.root}
      breakLabel="..."
      previousLabel="<"
      nextLabel=">"
      onPageChange={(event) => onChangePage(event.selected+1)}
      pageRangeDisplayed={4}
      pageCount={pageCount}
      renderOnZeroPageCount={null}
    />
  );
}

export default Pagination;
