import { http, HttpResponse, delay } from 'msw';
import { employees } from './data';

export const handlers = [
  http.get('/api/employees', async ({ request }) => {
    await delay(500);

    const url = new URL(request.url);
    const name = url.searchParams.get('name') ?? '';
    const department = url.searchParams.get('department') ?? '';
    const status = url.searchParams.get('status') ?? '';

    const filtered = employees.filter(
      (e) =>
        (name === '' || e.name.includes(name)) &&
        (department === '' || e.department === department) &&
        (status === '' || e.status === status),
    );

    return HttpResponse.json({ items: filtered, total: employees.length });
  }),
];
