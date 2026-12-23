/**
 * API 공통 응답
 * @template T 실제 데이터의 타입 (예: Employee, ListResponse<Employee>)
 */
export type ApiResponse<T> = {
  /** 처리 결과 코드 (예: '0000' 성공)*/
  code: string;
  /** 처리 결과 메시지 */
  message: string;
  /** 실제 응답 데이터 */
  data: T;
};

/**
 * 목록 조회 공통 응답
 * @template T 목록 한 건 타입 (예: Employee, Department)
 */
export type ListResponse<T> = {
  /** 목록 데이터 */
  items: T[];
  /** 총 건수 */
  total: number;
};
