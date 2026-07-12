import clsx from "clsx";

const Table = ({
  columns = [],
  data = [],
  emptyMessage = "No data available.",
  className = "",
}) => {
  return (
    <div
      className={clsx(
        "overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)]",
        className
      )}
    >
      <table className="w-full border-collapse">
        <thead className="bg-[var(--secondary)]">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className="border-b border-[var(--border)] px-5 py-3 text-left text-sm font-semibold text-[var(--foreground)]"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row, index) => (
              <tr
                key={row.id ?? index}
                className="transition-colors hover:bg-[var(--muted)]"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="border-b border-[var(--border)] px-5 py-4 text-sm text-[var(--foreground)]"
                  >
                    {column.render
                      ? column.render(row)
                      : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="py-10 text-center text-[var(--muted-foreground)]"
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;