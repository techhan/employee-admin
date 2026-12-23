import type { Department } from '../../types/department';

export const departments: Department[] = [
  {
    id: 10,
    name: '개발팀',
    managerId: 1016,
    managerName: '조현우',
    memberCount: 7,
  },
  {
    id: 20,
    name: '인사팀',
    managerId: 1002,
    managerName: '김순이',
    memberCount: 4,
  },
  {
    id: 30,
    name: '영업팀',
    managerId: 1012,
    managerName: '오승우',
    memberCount: 6,
  },
];
