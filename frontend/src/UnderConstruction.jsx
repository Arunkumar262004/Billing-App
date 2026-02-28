import React, { useEffect, useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .uc-root {
    font-family: 'DM Sans', sans-serif;
    background: #f7f6f3;
    min-height: 90vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  .uc-card {
    background: #fff;
    border: 1px solid #ebebeb;
    border-radius: 20px;
    box-shadow: 0 4px 32px rgba(0,0,0,0.06);
    padding: 52px 48px 44px;
    max-width: 420px;
    width: 100%;
    text-align: center;
  }

  /* ── icon ring ── */
  .uc-icon-wrap {
    width: 72px;
    height: 72px;
    border-radius: 20px;
    background: #f2f1ee;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 28px;
    position: relative;
  }
  .uc-icon-wrap::before {
    content: '';
    position: absolute;
    inset: -5px;
    border-radius: 24px;
    border: 1.5px dashed #d8d7d4;
    animation: rotateDash 8s linear infinite;
  }
  @keyframes rotateDash {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  .uc-icon { font-size: 2rem; }

  /* ── text ── */
  .uc-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.6rem;
    color: #111;
    line-height: 1.2;
    margin-bottom: 10px;
  }
  .uc-desc {
    font-size: 0.84rem;
    color: #aaa;
    line-height: 1.6;
    margin-bottom: 32px;
  }

  /* ── progress bar ── */
  .uc-progress-wrap {
    background: #f2f1ee;
    border-radius: 100px;
    height: 5px;
    overflow: hidden;
    margin-bottom: 8px;
  }
  .uc-progress-bar {
    height: 100%;
    width: 65%;
    background: #111;
    border-radius: 100px;
    animation: progressPulse 2s ease-in-out infinite alternate;
  }
  @keyframes progressPulse {
    from { width: 55%; opacity: 0.7; }
    to   { width: 72%; opacity: 1; }
  }
  .uc-progress-label {
    font-size: 0.7rem;
    color: #bbb;
    text-align: right;
    margin-bottom: 32px;
    letter-spacing: 0.04em;
  }

  /* ── dots ── */
  .uc-dots {
    display: flex;
    justify-content: center;
    gap: 6px;
    margin-bottom: 36px;
  }
  .uc-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #ddd;
    animation: dotBounce 1.4s ease-in-out infinite;
  }
  .uc-dot:nth-child(1) { animation-delay: 0s;    background: #111; }
  .uc-dot:nth-child(2) { animation-delay: 0.2s;  background: #555; }
  .uc-dot:nth-child(3) { animation-delay: 0.4s;  background: #aaa; }
  @keyframes dotBounce {
    0%, 80%, 100% { transform: scale(1); }
    40%           { transform: scale(1.5); }
  }

  /* ── divider ── */
  .uc-divider {
    height: 1px;
    background: linear-gradient(90deg, transparent, #ddd, transparent);
    margin-bottom: 28px;
  }

  /* ── button ── */
  .uc-btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: #fff;
    color: #111;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    padding: 10px 22px;
    border-radius: 100px;
    border: 1.5px solid #ddd;
    cursor: pointer;
    transition: background 0.18s, border-color 0.18s, transform 0.15s;
  }
  .uc-btn:hover {
    background: #111;
    color: #fff;
    border-color: #111;
    transform: translateY(-1px);
  }
`;

const HomeIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const UnderConstruction = () => {
  const [pct, setPct] = useState(65);

  useEffect(() => {
    document.title = "Under Construction";
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="uc-root">
        <div className="uc-card">

          {/* icon */}
          <div className="uc-icon-wrap">
            <span className="uc-icon">🔧</span>
          </div>

          {/* text */}
          <div className="uc-title">Under Construction</div>
          <div className="uc-desc">
            We're working hard to bring you this feature.<br />
            Please check back soon!
          </div>

          {/* progress */}
          <div className="uc-progress-wrap">
            <div className="uc-progress-bar" />
          </div>
          <div className="uc-progress-label">Building in progress…</div>

          {/* dots */}
          <div className="uc-dots">
            <div className="uc-dot" />
            <div className="uc-dot" />
            <div className="uc-dot" />
          </div>

          <div className="uc-divider" />

          {/* button */}
          <button className="uc-btn" onClick={() => window.location.href = "/dashboard"}>
            <HomeIcon /> Go Back Home
          </button>

        </div>
      </div>
    </>
  );
};

export default UnderConstruction;