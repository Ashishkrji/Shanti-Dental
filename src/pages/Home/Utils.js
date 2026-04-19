import React, { useState, useEffect, useRef } from "react";

// ─── Inject Google Fonts + Keyframes ─────────────────────────
export const injectStyles = () => {
  if (document.getElementById("shant-styles")) return;
  const style = document.createElement("style");
  style.id = "shant-styles";
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    @keyframes floatY  { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-10px)} }
    @keyframes floatY2 { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-7px)}  }
    @keyframes fadeUp    { from{opacity:0;transform:translateY(32px)}  to{opacity:1;transform:translateY(0)} }
    @keyframes fadeLeft  { from{opacity:0;transform:translateX(-36px)} to{opacity:1;transform:translateX(0)} }
    @keyframes fadeRight { from{opacity:0;transform:translateX(36px)}  to{opacity:1;transform:translateX(0)} }
    @keyframes scaleIn   { from{opacity:0;transform:translateY(28px) scale(.96)} to{opacity:1;transform:translateY(0) scale(1)} }
    @keyframes scrollLeft {
      0%   { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    input[type="text"], input[type="email"], input[type="tel"], input[type="date"], select {
      width: 100%;
      padding: 12px 16px;
      border: 1.5px solid #eaecef;
      border-radius: 12px;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.95rem;
      color: #1E2A38;
      background: #ffffff;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
      margin-top: 6px;
    }
    input:focus, select:focus {
      border-color: #E74C3C;
      box-shadow: 0 0 0 3px rgba(231,76,60,0.12);
    }
    input::placeholder { color: #9ca3af; }
    select { appearance: none; cursor: pointer; }
  `;
  document.head.appendChild(style);
};

// ─── Animation helper ─────────────────────────────────────────
export const anim = (name, delay = 0, dur = 0.65) => ({
  animation: `${name} ${dur}s ease both`,
  animationDelay: `${delay}s`,
});

// ─── CountUp ─────────────────────────────────────────────────
export function CountUp({ target, duration = 1800 }) {
  const num = parseInt(target.replace(/\D/g, ""));
  const suffix = target.replace(/[\d,]/g, "");
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = Math.ceil(num / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= num) {
        setCount(num);
        clearInterval(timer);
      } else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [num, duration]);

  return React.createElement(
    React.Fragment,
    null,
    count.toLocaleString(),
    suffix,
  );
}

// ─── useInView ────────────────────────────────────────────────
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, inView];
}
