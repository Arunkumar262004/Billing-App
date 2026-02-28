import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .bm-root {
    font-family: 'DM Sans', sans-serif;
    background: #f7f6f3;
    min-height: 100vh;
    padding: 28px 28px;
    color: #1a1a1a;
  }

  .bm-header { margin-bottom: 10px; }
  .bm-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.5rem;
    color: #111;
    line-height: 1;
  }
  .bm-subtitle { font-size: 0.78rem; color: #aaa; margin-top: 3px; }
  .bm-divider {
    height: 1px;
    background: linear-gradient(90deg, #ddd 60%, transparent);
    margin: 14px 0 20px;
  }

  .bm-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
    gap: 12px;
  }

  /* fixed height horizontal card */
  .bm-card {
    background: #fff;
    border: 1px solid #ebebeb;
    border-radius: 14px;
    padding: 0 16px;
    height: 68px;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 13px;
    box-shadow: 0 1px 8px rgba(0,0,0,0.04);
    transition: transform 0.18s, box-shadow 0.18s, border-color 0.18s;
    position: relative;
    overflow: hidden;
  }
  .bm-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0,0,0,0.08);
    border-color: #d8d7d4;
  }
  .bm-card::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 3px;
    border-radius: 14px 0 0 14px;
    opacity: 0;
    transition: opacity 0.2s;
  }
  .bm-card:hover::before { opacity: 1; }
  .bm-card.sale::before  { background: #16a34a; }
  .bm-card.stock::before { background: #c2410c; }
  .bm-card.pay::before   { background: #2563eb; }

  .bm-icon {
    width: 36px;
    height: 36px;
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: transform 0.18s;
  }
  .bm-card:hover .bm-icon { transform: scale(1.1); }
  .bm-icon.sale  { background: #f0fdf4; color: #16a34a; }
  .bm-icon.stock { background: #fff7ed; color: #c2410c; }
  .bm-icon.pay   { background: #eff6ff; color: #2563eb; }

  .bm-text { flex: 1; min-width: 0; }
  .bm-card-label {
    font-weight: 600;
    font-size: 0.86rem;
    color: #111;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .bm-card-desc {
    font-size: 0.71rem;
    color: #bbb;
    margin-top: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .bm-arrow {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #f2f1ee;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: background 0.15s, transform 0.15s;
  }
  .bm-card:hover .bm-arrow { background: #111; transform: translateX(2px); }
  .bm-card:hover .bm-arrow svg { stroke: #fff; }
`;

const ArrowIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);
const SaleIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="9" y1="13" x2="15" y2="13"/>
    <line x1="9" y1="17" x2="15" y2="17"/>
  </svg>
);
const StockIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
    <line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>
);
const PayIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2"/>
    <line x1="2" y1="10" x2="22" y2="10"/>
  </svg>
);

const cards = [
  { to: "/sales-my",    kind: "sale",  Icon: SaleIcon,  label: "Sales",   desc: "Bill your products" },
  { to: "/stock-my",   kind: "stock", Icon: StockIcon, label: "Stock",   desc: "Manage inventory"   },
  { to: "/payslip_my", kind: "pay",   Icon: PayIcon,   label: "Payslip", desc: "Generate payslips"  },
];

const Bill_My = () => {
  useEffect(() => { document.title = "Bill - Section"; }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="bm-root">
        <div className="bm-header">
          <div className="bm-title">Sales Section</div>
          <div className="bm-subtitle">Choose a module to get started</div>
        </div>
        <div className="bm-divider" />
        <div className="bm-grid">
          {cards.map((card) => (
            <Link key={card.to} to={card.to} className={`bm-card ${card.kind}`}>
              <div className={`bm-icon ${card.kind}`}><card.Icon /></div>
              <div className="bm-text">
                <div className="bm-card-label">{card.label}</div>
                <div className="bm-card-desc">{card.desc}</div>
              </div>
              <div className="bm-arrow"><ArrowIcon /></div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Bill_My;