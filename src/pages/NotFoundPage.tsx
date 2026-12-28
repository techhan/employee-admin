import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="py-20 text-center">
      <p className="mb-2 text-lg font-bold">페이지를 찾을 수 없습니다.</p>
      <p className="mb-6 text-sm text-gray-500">
        주소가 잘못되었거나 아직 준비 중인 화면입니다.
      </p>
      <Link to="/employees" className="text-sm text-blue-600 hover:underline">
        사원 목록으로
      </Link>
    </div>
  );
}
