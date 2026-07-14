# 如意国风科技蓝 · 后台玻璃态设计规范 (Glassmorphism)

> 调研依据: MDN `backdrop-filter`(Baseline 2024 已广泛支持) + CSS-Tricks《backdrop-filter》条目。
> 2025–2026 趋势: 由"重磨砂"转向 **Frosted Glass 2.0** —— 轻模糊(8–22px)、分层半透明、
> **有色玻璃(非纯白)**、1px 发丝高光边 + 内发光、多层阴影、降噪防色带、暗色原生玻璃、
> 并强制 `prefers-reduced-transparency` 回退实色。

## 核心理念
不要纯白玻璃。所有玻璃均**偏蓝调**, 与 #001f3f / #0066cc / #e6f2ff 融合; 印章红 #c1272d 仅作点睛(选中条、徽标), 留白与水墨意境靠渐变光晕实现。

## 1) 顶部导航栏 (60px 满宽, 固定)
- 背景: `rgba(230,242,255,0.42)`(浅蓝玻璃, 非白)
- `backdrop-filter: blur(16px) saturate(160%)`
- 边: `border-bottom: 1px solid rgba(255,255,255,0.55)` + 顶部内发光 `inset 0 1px 0 rgba(255,255,255,.6)`
- 阴影: 接触 0 1px 2px + 环境 0 8px 24px(rgba(0,31,63,.14))

## 2) 左侧菜单 / 卡片
- 侧栏: `linear-gradient(180deg, rgba(0,31,63,.82), rgba(0,51,102,.72))` + `blur(22px) saturate(140%)`, 右暗边 `inset -1px 0 0 rgba(255,255,255,.08)`
- 卡片: `rgba(255,255,255,0.46)` + `blur(12px) saturate(180%)`, `border-radius:14px`

## 3) backdrop-filter 取值
- 必须双写: `-webkit-backdrop-filter`(Safari 仍需要) + `backdrop-filter`
- blur 半径: 顶栏 16px / 卡片 12px / 侧栏 22px
- `saturate(140%–180%)` 增强底色蓝调; 滤镜可叠加(如 `blur() saturate() brightness()`)

## 4) 边框与多层阴影
- 边框: `1px solid rgba(255,255,255,0.55)`(发丝白边) + 内发光 `inset 0 1px 0 rgba(255,255,255,.6)`
- 阴影: 两层 —— 硬接触阴影(近) + 软环境阴影(远), 蓝调 `rgba(0,31,63,…)`

## 5) 配色融合要点
- 玻璃底色一律带蓝(浅蓝玻璃 / 深蓝渐变玻璃), 不出现纯白卡
- 背景铺 `radial-gradient` 蓝调光晕, 模拟水墨留白
- 印章红仅用于 selected/徽标, 占比 <5%

## 6) 直接可用代码
见 `src/styles/glassmorphism.css`(CSS 变量 + 组件类, 已含回退与无障碍媒体查询)。
引入: `import './styles/glassmorphism.css';`, 外壳套 `.ry-app`, 顶栏 `.ry-header`、侧栏 `.ry-sider`、内容 `.ry-content`、卡片 `.ry-glass-card`。
