import { client } from './client';
import type {
  EmployeeListResponse,
  EmployeeSearchParams,
} from '../types/employee';

export async function getEmployees(
  params: EmployeeSearchParams,
): Promise<EmployeeListResponse> {
  const res = await client.get<EmployeeListResponse>('/employees', { params });
  return res.data;
}
