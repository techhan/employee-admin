type AppLayoutProps = {
  children: React.ReactNode;
};

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div>
      <p>여기는 나중에 헤더</p>
      <p>여기는 나중에 사이드 메뉴</p>
      <main>{children}</main>
    </div>
  );
}
