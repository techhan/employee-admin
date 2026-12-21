import axios from 'axios';

export const client = axios.create({
  baseURL: '/api',
  timeout: 10_000,
});

/**
 * 요청 나가기 전 공통 처리
 */
client.interceptors.request.use((config) => {
  // 전처리
  return config;
});

/**
 * 응답 받은 후 공통 처리
 */
client.interceptors.response.use(
  (res) => res,
  (error) => {
    return Promise.reject(error);
  },
);
