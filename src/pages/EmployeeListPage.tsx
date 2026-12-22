import { useEffect, useState } from 'react';
import { getEmployees } from '../api/employeeApi';
import type { Employee } from '../types/employee';

export default function EmployeeListPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchEmployees = async () => {
      const data = await getEmployees();

      setEmployees(data.items);
      setTotal(data.total);
    };
    fetchEmployees();
  }, []);
  return (
    <div>
      <h1 className="mb-4 text-xl font-bold">사원 목록</h1>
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
    </div>
  );
}
