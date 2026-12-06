export default function TablePagination({
  page,
  pageSize,
  totalItems,
  selectedCount = 0,
  onPageChange,
  itemLabel = "items",
  selectable,
}) {
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  return (
    <div className="pagination">
      <span>
        Showing {start}–{end} of {totalItems} {itemLabel}
        {selectable && ` · ${selectedCount} selected`}
      </span>

      <div>
        <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          Previous
        </button>

        <b>
          {page} / {totalPages}
        </b>

        <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}
