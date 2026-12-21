import { http, HttpResponse } from 'msw';
import { employees } from './data';

export const handlers = [
  http.get('/api/employees', () => {
    return HttpResponse.json({ items: employees, total: employees.length });
  }),
];
