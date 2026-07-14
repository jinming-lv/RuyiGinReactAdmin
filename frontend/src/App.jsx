import { useState } from 'react';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import Content from './components/Content.jsx';

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* 动态极光背景 + 网格 + 印章红光晕 */}
      <div className="aurora-bg" />
      <div className="aurora-grid" />
      <div className="aurora-seal" />

      <div
        className={`app-shell ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
      >
        <Header
          onToggleSidebar={() => {
            if (window.innerWidth <= 880) setMobileOpen((v) => !v);
            else setCollapsed((v) => !v);
          }}
          onToggleTheme={() => {}}
        />
        <Sidebar />
        <Content />
      </div>
    </>
  );
}
