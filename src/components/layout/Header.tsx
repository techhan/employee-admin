type HeaderProps = {
  onToggleSidebar: () => void;
};

export default function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <header className="justify-between flex h-14 items-center border-b border-gray-200 bg-white px-6">
      <div className="flex items-center gap-3">
        <button
          className="rounded p-2 hover:bg-gray-100"
          aria-label="메뉴 접기/펼치기"
          onClick={onToggleSidebar}
        >
          ☰
        </button>
        <p className="text-lg font-bold">사원관리</p>
      </div>
      <p className="text-sm text-gray-600">이한솔님</p>
    </header>
  );
}
