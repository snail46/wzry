import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { to: '/', label: '首页', end: true },
  { to: '/equipment', label: '装备图鉴' },
  { to: '/heroes', label: '英雄出装' },
  { to: '/tier-list', label: '版本推荐' },
];

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-20 border-b border-line bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <NavLink to="/" className="flex shrink-0 items-center gap-2">
            <span className="text-2xl">⚔️</span>
            <span className="text-lg font-bold tracking-wide text-gold-light">
              王者辅助
            </span>
          </NavLink>
          <nav className="flex flex-1 items-center gap-1 overflow-x-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded px-3 py-1.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-gold/15 text-gold-light'
                      : 'text-fg-muted hover:text-fg'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* 主体内容 */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Outlet />
      </main>

      {/* 页脚 */}
      <footer className="border-t border-line bg-panel/50">
        <div className="mx-auto max-w-6xl px-4 py-4 text-center text-xs text-fg-muted">
          <p>王者荣耀辅助平台 · 数据仅供参考，请以游戏内为准</p>
          <p className="mt-1">非官方作品，仅供学习交流</p>
        </div>
      </footer>
    </div>
  );
}
