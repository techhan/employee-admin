import { useEffect, useState } from 'react';
import { getEmployees } from '../api/employeeApi';
import type { Employee } from '../types/employee';

export default function EmployeeListPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getEmployees();
        setEmployees(data.items);
        setTotal(data.total);
      } catch (error) {
        setError('사원 목록을 불러오지 못했습니다.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  let content;
  if (isLoading) {
    content = (
      <div className="space-y-3 rounded-1g border border-gray-200 bg-white p-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-6 animate-pulse rounded bg-gray-200" />
        ))}
      </div>
    );
  } else if (error) {
    content = <p className="py-10 text-center text-red-600">{error}</p>;
  } else if (employees.length == 0) {
    content = (
      <p className="py-10 text-center text-gray-500">조회 결과가 없습니다.</p>
    );
  } else {
    content = (
      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="whitespace-nowrap px-4 py-3 font-medium">사번</th>
              <th className="whitespace-nowrap px-4 py-3 font-medium">이름</th>
              <th className="whitespace-nowrap px-4 py-3 font-medium">부서</th>
              <th className="whitespace-nowrap px-4 py-3 font-medium">직급</th>
              <th className="whitespace-nowrap px-4 py-3 font-medium">
                입사일
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-medium">상태</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr
                key={employee.id}
                className="border-t border-gray-100 hover:bg-gray-50"
              >
                <td className="whitespace-nowrap px-4 py-3">{employee.id}</td>
                <td className="whitespace-nowrap px-4 py-3">{employee.name}</td>
                <td className="whitespace-nowrap px-4 py-3">
                  {employee.department}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  {employee.position}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  {employee.hireDate}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  {employee.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-4 text-xl font-bold">사원 목록</h1>

      {content}
    </div>
  );
}
