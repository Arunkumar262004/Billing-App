import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .sl-root {
    font-family: 'DM Sans', sans-serif;
    background: #f7f6f3;
    min-height: 100vh;
    padding: 16px 28px 40px;
    color: #1a1a1a;
  }

  /* ── header ── */
  .sl-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  .sl-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.6rem;
    color: #111;
    line-height: 1;
  }
  .sl-subtitle {
    font-size: 0.78rem;
    color: #aaa;
    margin-top: 2px;
    font-weight: 400;
  }
  .sl-btn-create {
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
  .sl-btn-create:hover { background: #333; transform: translateY(-1px); color: #000000; }

  /* ── divider ── */
  .sl-divider {
    height: 1px;
    background: linear-gradient(90deg, #ddd 60%, transparent);
    margin-bottom: 16px;
  }

  /* ── stat cards ── */
  .sl-stats {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
  }
  .sl-stat {
    background: #fff;
    border: 1px solid #ebebeb;
    border-radius: 12px;
    padding: 13px 18px;
    flex: 1;
    box-shadow: 0 1px 8px rgba(0,0,0,0.04);
  }
  .sl-stat-num {
    font-family: 'DM Serif Display', serif;
    font-size: 1.5rem;
    color: #111;
    line-height: 1;
  }
  .sl-stat-label {
    font-size: 0.7rem;
    color: #bbb;
    margin-top: 3px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .sl-stat-accent { color: #16a34a; }

  /* ── table card ── */
  .sl-table-wrap {
    background: #fff;
    border-radius: 16px;
    border: 1px solid #ebebeb;
    overflow: hidden;
    box-shadow: 0 2px 20px rgba(0,0,0,0.04);
  }

  .sl-table { width: 100%; border-collapse: collapse; }
  .sl-table thead tr {
    background: #f2f1ee;
    border-bottom: 1px solid #e8e8e5;
  }
  .sl-table th {
    padding: 11px 22px;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #777;
    text-align: left;
  }
  .sl-table tbody tr {
    border-bottom: 1px solid #f0f0ee;
    transition: background 0.15s;
  }
  .sl-table tbody tr:last-child { border-bottom: none; }
  .sl-table tbody tr:hover { background: #faf9f7; }
  .sl-table td {
    padding: 12px 22px;
    font-size: 0.875rem;
    color: #333;
    vertical-align: middle;
  }

  .sl-id {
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

  .sl-customer { font-weight: 500; color: #111; }

  .sl-price {
    font-family: 'DM Serif Display', serif;
    font-size: 1rem;
    color: #16a34a;
    font-variant-numeric: tabular-nums;
  }
  .sl-price::before { content: '₹'; font-size: 0.8rem; margin-right: 1px; opacity: 0.7; }

  .sl-actions { display: flex; gap: 6px; align-items: center; }
  .sl-action-btn {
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
  .sl-action-btn.edit   { border-color: #d6edd6; color: #2d7a2d; background: #f2faf2; }
  .sl-action-btn.edit:hover  { background: #2d7a2d; color: #fff; border-color: #2d7a2d; }
  .sl-action-btn.del    { border-color: #f5d5d5; color: #c0392b; background: #fdf3f3; }
  .sl-action-btn.del:hover   { background: #c0392b; color: #fff; border-color: #c0392b; }
  .sl-action-btn.print  { border-color: #ddd; color: #555; background: #f7f7f7; }
  .sl-action-btn.print:hover { background: #111; color: #fff; border-color: #111; }

  .sl-table tfoot tr {
    background: #f7f6f3;
    border-top: 2px solid #e8e8e5;
  }
  .sl-table tfoot td {
    padding: 12px 22px;
    font-size: 0.78rem;
    font-weight: 600;
    color: #555;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .sl-total-val {
    font-family: 'DM Serif Display', serif;
    font-size: 1.05rem;
    color: #111;
  }
  .sl-total-val::before { content: '₹'; font-size: 0.82rem; margin-right: 1px; opacity: 0.6; }

  .sl-empty {
    text-align: center;
    padding: 52px 24px;
    color: #aaa;
    font-size: 0.88rem;
  }
  .sl-empty-icon { font-size: 2rem; margin-bottom: 8px; }

  .sl-count {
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
const PrintIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 6 2 18 2 18 9"/>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
    <rect x="6" y="14" width="12" height="8"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const Sales_my = ({ base_url }) => {
  const [Sales_data, SetInput] = useState([]);
  const location = useLocation();

  function delete_by_id(delete_id) {
    axios.delete(base_url + `/sales-delete/${delete_id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
    }).then(() => {
      toast.success("Sales Entry Deleted Successfully");
      axios.get(base_url + "/sales-get", {
        headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
      }).then((res) => SetInput(res.data.data));
    });
  }

  const downloadPDF = async (id) => {
    const res = await axios.get(`${base_url}/download-pdf/${id}`, {
      responseType: "blob",
      headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
    });
    window.open(URL.createObjectURL(res.data), "_blank");
  };

  useEffect(() => {
    document.title = "Sales - My";
    if (location.state?.type === "success") toast.success(location.state.message);
    else if (location.state?.type === "failed") toast.error(location.state.message);
    axios.get(base_url + "/sales-get", {
      headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
    }).then((res) => SetInput(res.data.data));
  }, [base_url, location.state]);

  const total_price = Sales_data.reduce((sum, sale) => sum + Number(sale.price), 0);

  return (
    <>
      <style>{styles}</style>
      <div className="sl-root">

        <div className="sl-header">
          <div>
            <div className="sl-title">
              Sales
              {Sales_data.length > 0 && <span className="sl-count">{Sales_data.length} entries</span>}
            </div>
            <div className="sl-subtitle">View and manage your sales records</div>
          </div>
          <Link to="/sales-add" className="sl-btn-create">
            <PlusIcon /> Create Bill
          </Link>
        </div>

        <div className="sl-divider" />

        <div className="sl-stats">
          <div className="sl-stat">
            <div className="sl-stat-num">{Sales_data.length}</div>
            <div className="sl-stat-label">Total Bills</div>
          </div>
          <div className="sl-stat">
            <div className="sl-stat-num sl-stat-accent">₹{total_price.toLocaleString("en-IN")}</div>
            <div className="sl-stat-label">Total Revenue</div>
          </div>
        </div>

        <div className="sl-table-wrap">
          <table className="sl-table">
            <thead>
              <tr>
                <th>Sale ID</th>
                <th>Customer Name</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {Sales_data.length === 0 ? (
                <tr>
                  <td colSpan={4}>
                    <div className="sl-empty">
                      <div className="sl-empty-icon">🧾</div>
                      No sales yet. Create your first bill!
                    </div>
                  </td>
                </tr>
              ) : (
                Sales_data.map((sale) => (
                  <tr key={sale.id}>
                    <td><span className="sl-id">#{sale.id}</span></td>
                    <td><span className="sl-customer">{sale.customer_name}</span></td>
                    <td><span className="sl-price">{Number(sale.price).toLocaleString("en-IN")}</span></td>
                    <td>
                      <div className="sl-actions">
                        <Link to={`/sales-edit/${sale.id}`} className="sl-action-btn edit" title="Edit">
                          <EditIcon />
                        </Link>
                        <button onClick={() => delete_by_id(sale.id)} className="sl-action-btn del" title="Delete">
                          <TrashIcon />
                        </button>
                        <button onClick={() => downloadPDF(sale.id)} className="sl-action-btn print" title="Print PDF">
                          <PrintIcon />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {Sales_data.length > 0 && (
              <tfoot>
                <tr>
                  <td colSpan={2}>Total Revenue</td>
                  <td><span className="sl-total-val">{Number(total_price).toLocaleString("en-IN")}</span></td>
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

export default Sales_my;