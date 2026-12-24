type ListStatusProps = {
  isLoading: boolean;
  error: string | null;
  isEmpty: boolean;
  emptyMessage?: string;
  children: React.ReactNode;
};

export default function ListStatus({
  isLoading,
  error,
  isEmpty,
  emptyMessage = '조회 결과가 없습니다.',
  children,
}: ListStatusProps) {
  if (isLoading) {
    return (
      <div className="space-y-3 rounded-lg border border-gray-200 bg-white p-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-6 animate-pulse rounded bg-gray-200" />
        ))}
      </div>
    );
  }

  if (error) {
    return <p className="py-10 text-center text-red-600">{error}</p>;
  }

  if (isEmpty) {
    return <p className="py-10 text-center text-gray-500">{emptyMessage}</p>;
  }

  return <>{children}</>;
}
