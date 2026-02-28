import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .sk-root {
    font-family: 'DM Sans', sans-serif;
    background: #f7f6f3;
    min-height: 100vh;
    padding: 16px 28px 40px;
    color: #1a1a1a;
  }

  /* ── header ── */
  .sk-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  .sk-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.6rem;
    color: #111;
    line-height: 1;
  }
  .sk-subtitle {
    font-size: 0.78rem;
    color: #aaa;
    margin-top: 2px;
    font-weight: 400;
  }
  .sk-btn-create {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: #111;
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    padding: 9px 18px;
    border-radius: 100px;
    text-decoration: none;
    transition: background 0.2s, transform 0.15s;
    border: none;
    cursor: pointer;
    white-space: nowrap;
  }
  .sk-btn-create:hover { background: #333; transform: translateY(-1px); color: #000000; }

  /* ── divider ── */
  .sk-divider {
    height: 1px;
    background: linear-gradient(90deg, #ddd 60%, transparent);
    margin-bottom: 16px;
  }

  /* ── stat cards ── */
  .sk-stats {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
  }
  .sk-stat {
    background: #fff;
    border: 1px solid #ebebeb;
    border-radius: 12px;
    padding: 13px 18px;
    flex: 1;
    box-shadow: 0 1px 8px rgba(0,0,0,0.04);
  }
  .sk-stat-num {
    font-family: 'DM Serif Display', serif;
    font-size: 1.5rem;
    color: #111;
    line-height: 1;
  }
  .sk-stat-label {
    font-size: 0.7rem;
    color: #bbb;
    margin-top: 3px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .sk-stat-green { color: #16a34a; }
  .sk-stat-red   { color: #dc2626; }

  /* ── table card ── */
  .sk-table-wrap {
    background: #fff;
    border-radius: 16px;
    border: 1px solid #ebebeb;
    overflow: hidden;
    box-shadow: 0 2px 20px rgba(0,0,0,0.04);
  }

  .sk-table { width: 100%; border-collapse: collapse; }
  .sk-table thead tr {
    background: #f2f1ee;
    border-bottom: 1px solid #e8e8e5;
  }
  .sk-table th {
    padding: 11px 22px;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #777;
    text-align: left;
  }
  .sk-table tbody tr {
    border-bottom: 1px solid #f0f0ee;
    transition: background 0.15s;
  }
  .sk-table tbody tr:last-child { border-bottom: none; }
  .sk-table tbody tr:hover { background: #faf9f7; }
  .sk-table td {
    padding: 12px 22px;
    font-size: 0.875rem;
    color: #333;
    vertical-align: middle;
  }

  .sk-id {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 26px;
    height: 26px;
    padding: 0 7px;
    border-radius: 7px;
    background: #f2f1ee;
    font-size: 0.76rem;
    font-weight: 600;
    color: #666;
  }

  .sk-product-name { font-weight: 500; color: #111; }

  .sk-code {
    display: inline-block;
    background: #f5f0e8;
    border-radius: 6px;
    padding: 2px 9px;
    font-size: 0.76rem;
    color: #92400e;
    font-weight: 500;
    letter-spacing: 0.04em;
    border: 1px solid #e8dfc8;
  }

  .sk-qty {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-weight: 600;
    font-size: 0.88rem;
  }
  .sk-qty-low { color: #dc2626; }
  .sk-qty-mid { color: #b45309; }
  .sk-qty-ok  { color: #16a34a; }
  .sk-qty-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    opacity: 0.7;
    flex-shrink: 0;
  }

  .sk-actions { display: flex; gap: 6px; align-items: center; }
  .sk-action-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 9px;
    border: 1.5px solid transparent;
    cursor: pointer;
    transition: all 0.15s;
    background: none;
    text-decoration: none;
  }
  .sk-action-btn.edit  { border-color: #d6edd6; color: #2d7a2d; background: #f2faf2; }
  .sk-action-btn.edit:hover { background: #2d7a2d; color: #fff; border-color: #2d7a2d; }
  .sk-action-btn.del   { border-color: #f5d5d5; color: #c0392b; background: #fdf3f3; }
  .sk-action-btn.del:hover  { background: #c0392b; color: #fff; border-color: #c0392b; }

  .sk-table tfoot tr {
    background: #f7f6f3;
    border-top: 2px solid #e8e8e5;
  }
  .sk-table tfoot td {
    padding: 12px 22px;
    font-size: 0.78rem;
    font-weight: 600;
    color: #555;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .sk-total-val {
    font-family: 'DM Serif Display', serif;
    font-size: 1.05rem;
    color: #111;
  }

  .sk-empty {
    text-align: center;
    padding: 52px 24px;
    color: #aaa;
    font-size: 0.88rem;
  }
  .sk-empty-icon { font-size: 2rem; margin-bottom: 8px; }

  .sk-count {
    display: inline-flex;
    align-items: center;
    background: #eee;
    color: #666;
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    padding: 2px 9px;
    border-radius: 100px;
    margin-left: 8px;
    vertical-align: middle;
    font-family: 'DM Sans', sans-serif;
  }
`;

const EditIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const TrashIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6"/><path d="M14 11v6"/>
    <path d="M9 6V4h6v2"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

function qtyClass(qty) {
  const n = Number(qty);
  if (n <= 5)  return "sk-qty sk-qty-low";
  if (n <= 20) return "sk-qty sk-qty-mid";
  return "sk-qty sk-qty-ok";
}

const Stock_my = ({ base_url }) => {
  const [input, SetInput] = useState([]);
  const location = useLocation();

  function delete_by_id(delete_id) {
    axios.delete(base_url + `/stock-delete/${delete_id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
    }).then(() => {
      toast.success(`Stock #${delete_id} deleted successfully`);
      axios.get(base_url + "/stock-get", {
        headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
      }).then((res) => SetInput(res.data.data));
    });
  }

  useEffect(() => {
    document.title = "Stock - My";
    if (location.state?.type === "success") toast.success(location.state.message);
    else if (location.state?.type === "failed") toast.error(location.state.message);
    axios.get(base_url + "/stock-get", {
      headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
    }).then((res) => SetInput(res.data.data));
  }, [base_url, location.state]);

  const totalQty = input.reduce((sum, s) => sum + Number(s.stock_qty), 0);
  const lowStock = input.filter((s) => Number(s.stock_qty) <= 5).length;

  return (
    <>
      <style>{styles}</style>
      <div className="sk-root">

        <div className="sk-header">
          <div>
            <div className="sk-title">
              Stock
              {input.length > 0 && <span className="sk-count">{input.length} products</span>}
            </div>
            <div className="sk-subtitle">View and manage your inventory</div>
          </div>
          <Link to="/stock-add" className="sk-btn-create">
            <PlusIcon /> Add Stock
          </Link>
        </div>

        <div className="sk-divider" />

        <div className="sk-stats">
          <div className="sk-stat">
            <div className="sk-stat-num">{input.length}</div>
            <div className="sk-stat-label">Products</div>
          </div>
          <div className="sk-stat">
            <div className="sk-stat-num sk-stat-green">{totalQty.toLocaleString()}</div>
            <div className="sk-stat-label">Total Units</div>
          </div>
          <div className="sk-stat">
            <div className="sk-stat-num sk-stat-red">{lowStock}</div>
            <div className="sk-stat-label">Low Stock</div>
          </div>
        </div>

        <div className="sk-table-wrap">
          <table className="sk-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Product Name</th>
                <th>Product Code</th>
                <th>Qty</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {input.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className="sk-empty">
                      <div className="sk-empty-icon">📦</div>
                      No stock entries yet. Add your first product!
                    </div>
                  </td>
                </tr>
              ) : (
                input.map((stock) => (
                  <tr key={stock.id}>
                    <td><span className="sk-id">#{stock.id}</span></td>
                    <td><span className="sk-product-name">{stock.product_name}</span></td>
                    <td><span className="sk-code">{stock.product_code}</span></td>
                    <td>
                      <span className={qtyClass(stock.stock_qty)}>
                        <span className="sk-qty-dot" />
                        {stock.stock_qty}
                      </span>
                    </td>
                    <td>
                      <div className="sk-actions">
                        <Link to={`/stock-edit/${stock.id}`} className="sk-action-btn edit" title="Edit">
                          <EditIcon />
                        </Link>
                        <button onClick={() => delete_by_id(stock.id)} className="sk-action-btn del" title="Delete">
                          <TrashIcon />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {input.length > 0 && (
              <tfoot>
                <tr>
                  <td colSpan={3}>Total Units in Stock</td>
                  <td><span className="sk-total-val">{totalQty.toLocaleString()}</span></td>
                  <td />
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        <ToastContainer pauseOnHover autoClose={3000} position="top-right" />
      </div>
    </>
  );
};

export default Stock_my;