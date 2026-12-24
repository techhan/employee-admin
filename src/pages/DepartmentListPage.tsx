import { useState, useEffect } from 'react';
import { getDepartments } from '../api/departmentApi';
import type { Department } from '../types/department';

export default function DepartmentListPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [total, setTotal] = useState(0);

  const fetchDepartments = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await getDepartments();
      setDepartments(data.items);
      setTotal(data.total);
    } catch {
      setError('부서 목록을 불러오지 못했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  let content;

  if (isLoading) {
    content = (
      <div className="space-y-3 rounded-lg border border-gray-200 bg-white p-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-6 animate-pulse rounded bg-gray-200" />
        ))}
      </div>
    );
  } else if (error) {
    content = <p className="py-10 text-center text-red-600">{error}</p>;
  } else if (departments.length === 0) {
    content = (
      <p className="py-10 text-center text-gray-500">조회 결과가 없습니다.</p>
    );
  } else {
    content = (
      <>
        <p className="mb-2 text-sm text-gray-600">총 {total}건</p>
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="whitespace-nowrap px-4 py-3 font-medium">
                  부서명
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-medium">
                  부서장
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-medium text-right">
                  인원수
                </th>
              </tr>
            </thead>
            <tbody>
              {departments.map((department) => (
                <tr
                  key={department.id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td className="whitespace-nowrap px-4 py-3">
                    {department.name}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {department.managerName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    {department.memberCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  return (
    <>
      <h1 className="mb-4 text-xl font-bold">부서 목록</h1>
      {content}
    </>
  );
}
