import { useState } from 'react';
import { Icon } from './Icon.jsx';
import { menuData } from '../mock/dashboard.js';

export default function Sidebar() {
  const [open, setOpen] = useState({ user: true });
  const [active, setActive] = useState('home');

  return (
    <aside className="app-sidebar">
      <div className="sidebar-head">
        <div className="seal">如</div>
        <div className="brand-text">
          <span className="brand-name" style={{ fontSize: 15 }}>如意台</span>
          <span className="brand-sub">MENU</span>
        </div>
      </div>

      <nav className="nav scroll-area">
        {menuData.map((m) => {
          if (m.group) {
            return (
              <div
                key={m.key}
                className={`nav-item ${active === m.key ? 'active' : ''}`}
                onClick={() => setActive(m.key)}
              >
                <span className="nav-ico"><Icon name={m.icon} /></span>
                <span className="nav-label">{m.label}</span>
              </div>
            );
          }
          const isOpen = open[m.key];
          return (
            <div key={m.key}>
              <div
                className={`nav-item ${isOpen ? 'open' : ''}`}
                onClick={() => setOpen((s) => ({ ...s, [m.key]: !s[m.key] }))}
              >
                <span className="nav-ico"><Icon name={m.icon} /></span>
                <span className="nav-label">{m.label}</span>
                <span className="nav-arrow"><Icon name="arrow" /></span>
              </div>
              {isOpen && (
                <div className="nav-sub">
                  {m.children.map((c, i) => (
                    <div
                      key={i}
                      className={`nav-item ${active === `${m.key}-${i}` ? 'active' : ''}`}
                      onClick={() => setActive(`${m.key}-${i}`)}
                    >
                      <span className="nav-label">{c}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-foot">
        <span className="pulse" />
        <span>系统运行正常 · v0.1.0</span>
      </div>
    </aside>
  );
}
