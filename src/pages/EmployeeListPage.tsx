import { useEffect, useState } from 'react';
import { getEmployees } from '../api/employeeApi';
import type { Employee, EmployeeSearchParams } from '../types/employee';
import { TotalCount, ListStatus, DataTable } from '../components/common';
import type { Column } from '../components/common';

const initialFilters = { name: '', department: '', status: '' };
const statusClass: Record<Employee['status'], string> = {
  재직: 'bg-green-100 text-green-800',
  휴직: 'bg-amber-100 text-amber-800',
  퇴직: 'bg-gray-100 text-gray-700',
};

const employeeColumns: Column<Employee>[] = [
  { key: 'id', header: '사번' },
  { key: 'name', header: '이름' },
  { key: 'department', header: '부서' },
  { key: 'position', header: '직급' },
  { key: 'hireDate', header: '입사일' },
  {
    key: 'status',
    header: '상태',
    render: (row) => (
      <span
        className={`rounded-full px-2  py-0.5 text-xs ${statusClass[row.status]}`}
      >
        {row.status}
      </span>
    ),
  },
];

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

      <ListStatus
        isLoading={isLoading}
        error={error}
        isEmpty={employees.length === 0}
      >
        <TotalCount total={total} />
        <DataTable
          columns={employeeColumns}
          rows={employees}
          rowKey="id"
        ></DataTable>
      </ListStatus>
    </div>
  );
}
