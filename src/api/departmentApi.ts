import { client } from './client';
import type { DepartmentListResponse } from '../types/department';

export async function getDepartments(): Promise<DepartmentListResponse> {
  const res = await client.get<DepartmentListResponse>('/departments');
  return res.data;
}
