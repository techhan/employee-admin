import { createBrowserRouter } from 'react-router';
import { Navigate } from 'react-router';
import AppLayout from './components/layout/AppLayout';
import EmployeeListPage from './pages/EmployeeListPage';
import DepartmentListPage from './pages/DepartmentListPage';
import NotFoundPage from './pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/employees" replace /> },
      { path: 'employees', element: <EmployeeListPage /> },
      { path: 'departments', element: <DepartmentListPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
