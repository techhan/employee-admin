type TotalCountProps = {
  total: number;
};

export default function TotalCount({ total }: TotalCountProps) {
  return <p className="mb-2 text-sm text-gray-600">총 {total}건</p>;
}
