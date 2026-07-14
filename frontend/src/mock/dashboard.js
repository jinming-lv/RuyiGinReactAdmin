// 全部为 Mock 数据，不调用真实后端

export const dashboardStats = [
  { key: 'uv', title: '今日访客', value: 12890, suffix: '', icon: 'team', trend: 12.5, color: '#00c2ff' },
  { key: 'au', title: '活跃用户', value: 3217, suffix: '', icon: 'user', trend: 8.2, color: '#4d8bff' },
  { key: 'order', title: '今日订单', value: 846, suffix: '笔', icon: 'shopping', trend: -3.4, color: '#7c5cff' },
  { key: 'gmv', title: '成交金额', value: 184.6, suffix: '万', icon: 'transaction', trend: 21.7, color: '#00e0c6' },
];

// 近 7 日访问趋势（用于迷你柱状图）
export const visitTrend = [
  { day: '周一', value: 8200 },
  { day: '周二', value: 9320 },
  { day: '周三', value: 10120 },
  { day: '周四', value: 8840 },
  { day: '周五', value: 11260 },
  { day: '周六', value: 13480 },
  { day: '周日', value: 12890 },
];

// 业务分布（用于环形图，纯 CSS conic-gradient）
export const bizDistribution = [
  { name: '用户增长', value: 38, color: '#00c2ff' },
  { name: '订单交易', value: 27, color: '#4d8bff' },
  { name: '内容运营', value: 19, color: '#7c5cff' },
  { name: '系统服务', value: 16, color: '#00e0c6' },
];

// 实时动态（滚动播报）
export const liveFeed = [
  { time: '09:42', user: '云鹤居士', action: '登录系统', tag: '认证' },
  { time: '09:38', user: '青鸾', action: '新增订单 #88231', tag: '交易' },
  { time: '09:31', user: '白泽', action: '更新用户画像', tag: '数据' },
  { time: '09:20', user: '玄武', action: '配置风控规则', tag: '安全' },
  { time: '09:12', user: '麒麟', action: '发布运营活动', tag: '运营' },
  { time: '09:05', user: '朱雀', action: '导出月度报表', tag: '报表' },
];

// 左侧菜单（国风命名）
export const menuData = [
  { key: 'home', label: '如意首页', icon: 'home', group: true },
  { key: 'user', label: '用户管理', icon: 'user-group', children: ['用户列表', '角色权限', '用户分组'] },
  { key: 'trade', label: '交易运营', icon: 'trade', children: ['订单中心', '支付流水', '退款管理'] },
  { key: 'data', label: '数据分析', icon: 'chart', children: ['访问分析', '转化漏斗', '留存报告'] },
  { key: 'content', label: '内容中心', icon: 'content', children: ['文章管理', '素材库', '评论审核'] },
  { key: 'system', label: '系统设置', icon: 'setting', children: ['基础配置', '安全中心', '操作日志'] },
];
