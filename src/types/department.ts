export type Department = {
  id: number;
  name: string;
  managerId: number;
  managerName: string;
  memberCount: number;
};

export type DepartmentListResponse = {
  items: Department[];
  total: number;
};
