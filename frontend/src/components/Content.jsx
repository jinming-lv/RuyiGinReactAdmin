import { useState, useEffect } from 'react';
import { Icon } from './Icon.jsx';
import { useTilt } from '../hooks/useTilt.js';
import {
  dashboardStats, visitTrend, bizDistribution, liveFeed,
} from '../mock/dashboard.js';

function StatCard({ s, index }) {
  const tilt = useTilt(6);
  const max = Math.max(...visitTrend.map((v) => v.value));
  return (
    <div
      className="stat-card rise"
      style={{ '--accent': s.color, animationDelay: `${index * 0.08}s` }}
      {...tilt}
    >
      <div className="stat-top">
        <div className="stat-ico"><Icon name={s.icon} /></div>
        <div className={`stat-spark ${s.trend >= 0 ? 'up' : 'down'}`}>
          {s.trend >= 0 ? '▲' : '▼'} {Math.abs(s.trend)}%
        </div>
      </div>
      <div className="stat-value">
        {s.value.toLocaleString()}
        {s.suffix && <span className="suffix">{s.suffix}</span>}
      </div>
      <div className="stat-label">{s.title}</div>
      <div className="spark">
        {visitTrend.map((v, i) => (
          <i key={i} style={{ height: `${(v.value / max) * 100}%` }} />
        ))}
      </div>
    </div>
  );
}

function Donut() {
  const [d] = useState(bizDistribution);
  return (
    <div className="donut-wrap">
      <div
        className="donut"
        style={{
          '--c1': d[0].color, '--c2': d[1].color, '--c3': d[2].color, '--c4': d[3].color,
        }}
      >
        <div className="donut-center">
          <div>
            <b>100%</b>
            <span>业务覆盖</span>
          </div>
        </div>
      </div>
      <div className="legend">
        {d.map((x) => (
          <div className="legend-row" key={x.name}>
            <span className="dotc" style={{ background: x.color }} />
            {x.name}
            <b>{x.value}%</b>
          </div>
        ))}
      </div>
    </div>
  );
}

function Bars() {
  const max = Math.max(...visitTrend.map((v) => v.value));
  return (
    <div className="bars">
      {visitTrend.map((v) => (
        <div className="col" key={v.day}>
          <div className="bar" data-v={v.value.toLocaleString()} style={{ height: `${(v.value / max) * 100}%` }} />
          <span className="lbl">{v.day.replace('周', '')}</span>
        </div>
      ))}
    </div>
  );
}

function Feed() {
  const [list, setList] = useState(liveFeed);
  // 模拟实时滚动（仅前端 Mock）
  useEffect(() => {
    const t = setInterval(() => {
      setList((prev) => {
        const next = [...prev];
        const moved = next.shift();
        next.push({ ...moved, time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) });
        return next;
      });
    }, 3200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="feed scroll-area">
      {list.map((f, i) => (
        <div className="feed-item" key={i}>
          <span className="ftime">{f.time}</span>
          <span className="favatar">{f.user[0]}</span>
          <span className="ftext"><b>{f.user}</b> {f.action}</span>
          <span className="ftag">{f.tag}</span>
        </div>
      ))}
    </div>
  );
}

export default function Content() {
  return (
    <main className="app-main scroll-area">
      {/* 页面标题行 */}
      <div className="page-head rise" style={{ animationDelay: '0s' }}>
        <div className="page-title">
          <h1>如意首页</h1>
          <div className="crumb">控制台 / <b>数据总览</b></div>
        </div>
        <div className="page-actions">
          <button className="btn">⤓ 导出报表</button>
          <button className="btn primary">＋ 新建任务</button>
        </div>
      </div>

      {/* 欢迎横幅 */}
      <section className="hero rise" style={{ animationDelay: '0.05s' }}>
        <div className="hero-inner">
          <div>
            <h2>欢迎回到如意 · 国风科技蓝控制台</h2>
            <p>
              本系统基于 Gin + React 构建，采用前后端分离架构。当前为 Mock 演示版本，
              所有数据均为前端模拟。融合中式典雅与现代科技蓝，愿您运筹帷幄，吉祥如意，万事顺遂。
            </p>
          </div>
          <div className="seal-stamp">如意<small>RUYI</small></div>
        </div>
      </section>

      {/* 数据卡 */}
      <section className="stat-grid">
        {dashboardStats.map((s, i) => (
          <StatCard key={s.key} s={s} index={i} />
        ))}
      </section>

      {/* 图表 + 播报 */}
      <section className="panel-row">
        <div className="panel rise" style={{ animationDelay: '0.18s' }}>
          <div className="panel-head">
            <h3>业务分布</h3>
            <span className="more">查看详情 ›</span>
          </div>
          <Donut />
          <div className="panel-head" style={{ marginTop: 22 }}>
            <h3>近 7 日访问趋势</h3>
          </div>
          <Bars />
        </div>

        <div className="panel rise" style={{ animationDelay: '0.26s' }}>
          <div className="panel-head">
            <h3>实时动态</h3>
            <span className="more">全部 ›</span>
          </div>
          <Feed />
        </div>
      </section>

      <div className="copyright">
        © 2026 <b>如意 · RuyiGinReactAdmin</b> · 国风科技蓝控制台 · Mock 演示版
      </div>
    </main>
  );
}
