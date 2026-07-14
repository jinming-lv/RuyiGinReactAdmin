// 轻量图标映射（用 Unicode 字符/符号，零依赖，避免重型图标库体积）
export const Icons = {
  home: '🏠',       // 首页
  'user-group': '👥',
  user: '👤',
  trade: '💱',
  chart: '📊',
  content: '📜',
  setting: '⚙️',
  team: '👥',
  shopping: '🛒',
  transaction: '💠',
  search: '🔍',
  bell: '🔔',
  mail: '✉️',
  menu: '☰',
  sun: '☀',
  moon: '🌙',
  gear: '⚙',
  arrow: '›',
};

export function Icon({ name, className }) {
  return <span className={className} aria-hidden="true">{Icons[name] || '•'}</span>;
}
