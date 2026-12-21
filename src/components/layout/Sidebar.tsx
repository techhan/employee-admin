type MenuItem = {
  id: string;
  label: string;
};

const menuList: MenuItem[] = [
  { id: 'employee', label: '사원 관리' },
  { id: 'department', label: '부서 관리' },
  { id: 'attendance', label: '근태 관리' },
];

export default function Sidebar() {
  return (
    <nav className="w-60 border-r bg-white p-4">
      <div className="flex flex-col gap-1">
        {menuList.map((menu) => (
          <button
            key={menu.id}
            className="rounded px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
          >
            {menu.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
