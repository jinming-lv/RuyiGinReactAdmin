import { Icon } from './Icon.jsx';

export default function Header({ onToggleSidebar, onToggleTheme, collapsed }) {
  return (
    <header className="app-header">
      <button className="icon-btn" onClick={onToggleSidebar} title="展开/收起菜单" style={{ display: 'none' }}>
        <Icon name="menu" />
      </button>

      <div className="brand">
        <div className="brand-logo">
          <img src="/favicon.svg" alt="如意" />
        </div>
        <div className="brand-text">
          <span className="brand-name">如意 · 国风科技蓝</span>
          <span className="brand-sub">R U Y I&nbsp;&nbsp;G I N&nbsp;&nbsp;A D M I N</span>
        </div>
      </div>

      <div className="header-spacer" />

      <label className="header-search">
        <Icon name="search" />
        <input placeholder="搜索功能、订单、用户…" />
      </label>

      <button className="icon-btn" title="主题切换" onClick={onToggleTheme}>
        <Icon name="moon" />
      </button>
      <button className="icon-btn" title="消息">
        <Icon name="mail" />
        <span className="dot" />
      </button>
      <button className="icon-btn" title="通知">
        <Icon name="bell" />
        <span className="dot" />
      </button>

      <div className="user-chip" title="管理员">
        <div className="user-avatar">如</div>
        <div className="user-meta">
          <b>如意管家</b>
          <span>超级管理员</span>
        </div>
      </div>
    </header>
  );
}
