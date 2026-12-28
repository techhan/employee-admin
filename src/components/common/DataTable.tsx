export type Align = 'left' | 'center' | 'right';

export type Column<T> = {
  key: keyof T;
  header: string;
  align?: Align;
  render?: (row: T) => React.ReactNode;
};

type DataTableProps<T> = {
  columns: Column<T>[];
  rows: T[];
  rowKey: keyof T;
};

const alignClass: Record<Align, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

export default function DataTable<T>({
  columns,
  rows,
  rowKey,
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className={`whitespace-nowrap px-4 py-3 font-medium ${alignClass[column.align ?? 'left']}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={String(row[rowKey])}
              className="border-t border-gray-100 hover:bg-gray-50"
            >
              {columns.map((column) => (
                <td
                  key={String(column.key)}
                  className={`whitespace-nowrap px-4 py-3 ${alignClass[column.align ?? 'left']}`}
                >
                  {column.render ? column.render(row) : String(row[column.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
