# 如意 · RuyiGinReactAdmin

> 基于 **Gin（后端）+ React（前端）** 的前后端分离后台管理系统。
> 当前版本：**前端初始版 · 如意国风科技蓝 2.0**（全部使用 Mock 数据，不调用真实后端）。

![如意国风科技蓝控制台](./screenshot.png)

---

## 一、项目简介

RuyiGinReactAdmin 是一套以「**如意国风科技蓝**」为主题的现代化后台管理框架，融合中式典雅（留白、云纹、印章红点缀）与现代科技感蓝色调（藏蓝深渊、极光渐变、玻璃拟态）。

本仓库当前已完成**前端初始版**，实现了后台管理首页与标准化布局骨架。后端（Gin）将在后续阶段接入。

| 项目 | 说明 |
|---|---|
| 项目名称 | RuyiGinReactAdmin |
| 技术栈 | Gin（后端，待实现） + React 19 + Vite 8 |
| 当前范围 | 仅前端，全部 Mock 数据 |
| 主题风格 | 如意国风科技蓝（藏蓝科技 + 中式典雅） |
| 仓库地址 | https://github.com/jinming-lv/RuyiGinReactAdmin.git |

---

## 二、目录结构

```
RuyiGinReactAdmin/
├── backend/                  # 后端代码（本次暂不实现）
├── frontend/                 # 前端代码（本次实现）
│   ├── public/
│   │   └── favicon.svg       # 如意云纹图标
│   ├── src/
│   │   ├── assets/           # cloud.svg（云纹）、hero.png 等静态资源
│   │   ├── components/       # Header / Sidebar / Content / Icon
│   │   ├── hooks/            # useTilt.js（轻量 3D 倾斜微交互）
│   │   ├── mock/             # dashboard.js（全部 Mock 数据）
│   │   ├── styles/           # tokens / background / layout / content 样式体系
│   │   ├── App.jsx           # 布局组装 + 动态极光背景
│   │   └── main.jsx         # 入口，引入样式体系
│   ├── docs/                 # 专家会诊玻璃态规范留档
│   ├── index.html
│   └── package.json
├── screenshot.png             # 当前页面效果截图
└── README.md
```

---

## 三、布局规范（固定标准，后续默认遵循）

| 区域 | 规格 |
|---|---|
| 顶部导航 | 固定高度（62px），水平撑满屏幕宽度 |
| 左侧菜单 | 固定宽度（232px），垂直撑满屏幕高度（顶部下方） |
| 内容区 | 自适应剩余宽高，内部内容溢出时**仅内容区垂直滚动** |
| 整体尺寸 | 严格等于浏览器窗口可视区域 **100vw × 100vh**，无内外滚动干扰 |

⚠️ **重要约定**：此布局为默认标准，后续所有页面默认沿用。若因特殊需求需调整，必须先向项目 owner 确认，不得擅自变更。

---

## 四、主题：如意国风科技蓝 2.0

视觉设计经玻璃拟态 / 3D 动效 / 渐变国风三方方案会诊后统筹落地，要点如下：

- **动态极光背景**：多层 `radial-gradient` mesh 渐变 + 缓慢漂移光斑 + 科技网格底纹 + 印章红微光晕
- **玻璃拟态（Glassmorphism）**：顶部导航 / 左侧菜单 / 数据卡片均采用 `backdrop-filter: blur()` 半透明玻璃质感，偏蓝调玻璃（非纯白）
- **3D 微交互**：数据卡片 hover 时 `perspective + rotateX/Y` 轻量倾斜；页面元素 staggered 入场；横幅流光扫过
- **数据可视化（纯 CSS）**：`conic-gradient` 业务分布环形图、CSS 柱状图、实时动态播报（Mock 滚动）
- **国风点缀**：如意云纹 favicon、印章红「如意」徽标、书法感渐变标题
- **无障碍降级**：`prefers-reduced-motion` 下关闭动效，`prefers-reduced-transparency` 下回退实色玻璃

设计令牌集中于 `src/styles/tokens.css`，便于后续统一调参。

---

## 五、快速开始

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:5173，端口被占用时自动顺延）
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

> 启动后浏览器访问终端提示的 `Local` 地址即可查看真实效果。

---

## 六、技术说明

- **零额外 UI 依赖**：移除了初始脚手架引入的 Ant Design 重型依赖，采用纯 CSS 实现全部视觉与动效，构建产物小、可控性强。
- **Mock 数据层**：所有业务数据来自 `src/mock/dashboard.js`，后续接入真实 Gin 后端时仅需替换数据获取层。
- **响应式**：窄屏（≤880px）下侧边菜单自动折叠为抽屉式，保证移动端可用性。

---

## 七、开发进度

- [x] 前端工程初始化（Vite + React）
- [x] 固定标准布局（顶栏 / 侧栏 / 内容区）
- [x] 如意国风科技蓝 2.0 主题（玻璃态 / 极光 / 3D 微交互）
- [x] 后台管理首页（数据卡 / 图表 / 实时播报，Mock）
- [ ] 后端 Gin 服务接入
- [ ] 多页面路由与权限体系
- [ ] 真实接口联调

---

## 八、分支说明

- `main`：主分支
- `dev`：开发分支（当前前端成果已提交至此，**未推送远程**）

---

<div align="center">

**吉祥如意 · 万事如意**

</div>
