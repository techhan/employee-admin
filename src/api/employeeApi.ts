import { client } from './client';
import type { EmployeeListResponse } from '../types/employee';

export async function getEmployees(): Promise<EmployeeListResponse> {
  const res = await client.get<EmployeeListResponse>('/employees');
  return res.data;
}
