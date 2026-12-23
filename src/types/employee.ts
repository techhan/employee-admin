import type { ListResponse } from './common';

export type Employee = {
  id: number;
  name: string;
  department: '개발팀' | '인사팀' | '영업팀';
  position: string;
  email: string;
  hireDate: string;
  status: '재직' | '휴직' | '퇴직';
};

export type EmployeeListResponse = ListResponse<Employee>;

export type EmployeeSearchParams = {
  name?: string;
  department?: string;
  status?: string;
};
