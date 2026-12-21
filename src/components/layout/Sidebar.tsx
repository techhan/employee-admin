import { useState } from 'react';

type SidebarProps = {
  isOpen: boolean;
};

type MenuItem = {
  id: string;
  label: string;
};

const menuList: MenuItem[] = [
  { id: 'employee', label: '사원 관리' },
  { id: 'department', label: '부서 관리' },
  { id: 'attendance', label: '근태 관리' },
];

export default function Sidebar({ isOpen }: SidebarProps) {
  const [selectedId, setSelectedId] = useState('employee');
  return (
    <nav
      className={`w-60 border-r border-gray-200 bg-white p-4 ${isOpen ? '' : 'hidden'}`}
    >
      <div className="flex flex-col gap-1">
        {menuList.map((menu) => (
          <button
            key={menu.id}
            className={`rounded px-3 py-2 text-left text-sm ${selectedId === menu.id ? 'bg-blue-50 font-bold text-blue-700' : 'text-gray-700 hover:bg-gray-100'} `}
            onClick={() => setSelectedId(menu.id)}
          >
            {menu.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
