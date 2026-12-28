import { createBrowserRouter } from 'react-router';
import AppLayout from './components/layout/AppLayout';
import EmployeeListPage from './pages/EmployeeListPage';
import DepartmentListPage from './pages/DepartmentListPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { path: 'employees', element: <EmployeeListPage /> },
      { path: 'departments', element: <DepartmentListPage /> },
    ],
  },
]);
