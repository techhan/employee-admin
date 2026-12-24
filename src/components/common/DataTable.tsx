export type Column<T> = {
  key: keyof T;
  header: string;
  align?: 'left' | 'right';
  render?: (row: T) => React.ReactNode;
};
