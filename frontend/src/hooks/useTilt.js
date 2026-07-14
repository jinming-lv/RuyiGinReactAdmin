import { useRef, useCallback } from 'react';

// 轻量 3D 倾斜微交互（纯 CSS transform，零依赖）
// 用法：<div {...useTilt(max)} />
export function useTilt(max = 7) {
  const ref = useRef(null);
  const onMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateY(-4px)`;
  }, [max]);
  const onLeave = useCallback(() => {
    const el = ref.current;
    if (el) el.style.transform = 'perspective(900px) rotateY(0) rotateX(0) translateY(0)';
  }, []);
  return { ref, onMouseMove: onMove, onMouseLeave: onLeave };
}
