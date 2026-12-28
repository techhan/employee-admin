import AppLayout from './components/layout/AppLayout';
import EmployeeListPage from './pages/EmployeeListPage';
import DepartmentListPage from './pages/DepartmentListPage';

function App() {
  return (
    <AppLayout>
      <EmployeeListPage />
    </AppLayout>
  );
}

export default App;
