import { useEffect } from 'react';
import { getEmployees } from '../api/employeeApi';

export default function EmployeeListPage() {
  useEffect(() => {
    const fetchEmployees = async () => {
      const data = await getEmployees();
      console.log(data);
    };
    fetchEmployees();
  }, []);
  return <h1 className="mb-4 text-xl font-bold">사원 목록</h1>;
}
