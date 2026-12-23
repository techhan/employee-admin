import type { ListResponse } from './common';

export type Department = {
  id: number;
  name: string;
  managerId: number;
  managerName: string;
  memberCount: number;
};

export type DepartmentListResponse = ListResponse<Department>;
