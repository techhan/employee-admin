import { http, HttpResponse, delay } from 'msw';
import { employees } from './data/employees';
import { departments } from './data/departments';

export const handlers = [
  /**
   * 사원 목록 조회
   */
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

    return HttpResponse.json({ items: filtered, total: filtered.length });
  }),

  /**
   * 부서 목록 조회
   */
  http.get('/api/departments', async () => {
    await delay(500);
    return HttpResponse.json({ items: departments, total: departments.length });
    //return HttpResponse.json({ message: '서버 오류' }, { status: 500 });
  }),
];
