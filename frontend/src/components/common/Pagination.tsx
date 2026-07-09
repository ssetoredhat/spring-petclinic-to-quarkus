import {
  FaFastBackward,
  FaStepBackward,
  FaStepForward,
  FaFastForward,
} from 'react-icons/fa';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div style={{ display: 'inline' }}>
      <span>pages </span>
      <span>[</span>
      {pageNumbers.map((page) => (
        <span key={page}>
          {currentPage === page ? (
            <span>{page}</span>
          ) : (
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handlePageChange(page);
              }}
            >
              {page}
            </a>
          )}
        </span>
      ))}
      <span>]&nbsp;</span>
      {currentPage > 1 ? (
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handlePageChange(1);
          }}
          title="First"
          className="fa fa-fast-backward"
          style={{ display: 'inline' }}
        >
          <FaFastBackward style={{ display: 'inline' }} />
        </a>
      ) : (
        <span title="First" className="fa fa-fast-backward" style={{ display: 'inline' }}>
          <FaFastBackward style={{ display: 'inline' }} />
        </span>
      )}
      {currentPage > 1 ? (
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handlePageChange(currentPage - 1);
          }}
          title="Previous"
          className="fa fa-step-backward"
          style={{ display: 'inline' }}
        >
          <FaStepBackward style={{ display: 'inline' }} />
        </a>
      ) : (
        <span title="Previous" className="fa fa-step-backward" style={{ display: 'inline' }}>
          <FaStepBackward style={{ display: 'inline' }} />
        </span>
      )}
      {currentPage < totalPages ? (
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handlePageChange(currentPage + 1);
          }}
          title="Next"
          className="fa fa-step-forward"
          style={{ display: 'inline' }}
        >
          <FaStepForward style={{ display: 'inline' }} />
        </a>
      ) : (
        <span title="Next" className="fa fa-step-forward" style={{ display: 'inline' }}>
          <FaStepForward style={{ display: 'inline' }} />
        </span>
      )}
      {currentPage < totalPages ? (
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handlePageChange(totalPages);
          }}
          title="Last"
          className="fa fa-fast-forward"
          style={{ display: 'inline' }}
        >
          <FaFastForward style={{ display: 'inline' }} />
        </a>
      ) : (
        <span title="Last" className="fa fa-fast-forward" style={{ display: 'inline' }}>
          <FaFastForward style={{ display: 'inline' }} />
        </span>
      )}
    </div>
  );
}
