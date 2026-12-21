import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('/api/employees', () => {
    return HttpResponse.json([
      { id: 1001, name: '홍길동' },
      { id: 1002, name: '김철수' },
    ]);
  }),
];
