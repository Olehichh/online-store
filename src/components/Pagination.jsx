export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      <button
        className="btn-secondary"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        ← Назад
      </button>

      <span>
        Сторінка {page} з {totalPages}
      </span>

      <button
        className="btn-secondary"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Вперед →
      </button>
    </div>
  );
}
