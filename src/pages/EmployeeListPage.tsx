import { useEffect, useState } from 'react';
import { getEmployees } from '../api/employeeApi';
import type { Employee, EmployeeSearchParams } from '../types/employee';

const initialFilters = { name: '', department: '', status: '' };
const statusClass: Record<Employee['status'], string> = {
  재직: 'bg-green-100 text-green-800',
  휴직: 'bg-amber-100 text-amber-800',
  퇴직: 'bg-gray-100 text-gray-700',
};

export default function EmployeeListPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState(initialFilters);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleReset = () => {
    setFilters(initialFilters);
    fetchEmployees(initialFilters);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetchEmployees(filters);
  };

  const fetchEmployees = async (params: EmployeeSearchParams = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getEmployees(params);
      setEmployees(data.items);
      setTotal(data.total);
    } catch {
      setError('사원 목록을 불러오지 못했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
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
  } else if (employees.length === 0) {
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
                  사번
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-medium">
                  이름
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-medium">
                  부서
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-medium">
                  직급
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-medium">
                  입사일
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-medium">
                  상태
                </th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td className="whitespace-nowrap px-4 py-3">{employee.id}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {employee.name}
                  </td>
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
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${statusClass[employee.status]}`}
                    >
                      {employee.status}
                    </span>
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
    <div>
      <h1 className="mb-4 text-xl font-bold">사원 목록</h1>
      <form
        onSubmit={handleSubmit}
        className="mb-4 flex flex-wrap items-end rounded-lg border border-gray-200 bg-white p-4 gap-3"
      >
        <label className="flex flex-col gap-1 text-sm text-gray-600">
          이름
          <input
            name="name"
            value={filters.name}
            onChange={handleChange}
            className="rounded border border-gray-300 px-3 py-2 text-sm"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-gray-600">
          부서
          <select
            name="department"
            value={filters.department}
            onChange={handleChange}
            className="rounded border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">전체</option>
            <option value="개발팀">개발팀</option>
            <option value="인사팀">인사팀</option>
            <option value="영업팀">영업팀</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-gray-600">
          상태
          <select
            name="status"
            value={filters.status}
            onChange={handleChange}
            className="rounded border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">전체</option>
            <option value="재직">재직</option>
            <option value="휴직">휴직</option>
            <option value="퇴직">퇴직</option>
          </select>
        </label>
        <div className="flex gap-2">
          <button
            type="submit"
            className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
          >
            조회
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded border border-gray-300 bg-white px-4 py-2 text-sm hover:bg-gray-50"
          >
            초기화
          </button>
        </div>
      </form>
      {content}
    </div>
  );
}
