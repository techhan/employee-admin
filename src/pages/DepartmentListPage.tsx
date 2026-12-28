import { useState, useEffect } from 'react';
import { getDepartments } from '../api/departmentApi';
import type { Department } from '../types/department';
import { TotalCount, ListStatus, DataTable } from '../components/common';
import type { Column } from '../components/common';

const departmentColumns: Column<Department>[] = [
  { key: 'name', header: '부서명' },
  { key: 'managerName', header: '부서장' },
  { key: 'memberCount', header: '인원수', align: 'right' },
];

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

  return (
    <>
      <h1 className="mb-4 text-xl font-bold">부서 목록</h1>
      <ListStatus
        isLoading={isLoading}
        error={error}
        isEmpty={departments.length === 0}
      >
        <TotalCount total={total} />
        <DataTable
          columns={departmentColumns}
          rows={departments}
          rowKey="id"
        ></DataTable>
      </ListStatus>
    </>
  );
}
