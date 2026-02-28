import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .ps-root {
    font-family: 'DM Sans', sans-serif;
    background: #f7f6f3;
    min-height: 100vh;
    padding: 40px 32px;
    color: #1a1a1a;
  }

  /* ── header ── */
  .ps-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 32px;
  }
  .ps-title {
    font-family: 'DM Serif Display', serif;
    font-size: 2rem;
    color: #111;
    line-height: 1;
  }
  .ps-subtitle {
    font-size: 0.82rem;
    color: #888;
    margin-top: 4px;
    font-weight: 400;
    letter-spacing: 0.02em;
  }
  .ps-btn-create {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: #111;
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    padding: 10px 20px;
    border-radius: 100px;
    text-decoration: none;
    transition: background 0.2s, transform 0.15s;
    border: none;
    cursor: pointer;
    white-space: nowrap;
  }
  .ps-btn-create:hover { background: #333; transform: translateY(-1px); }

  /* ── divider ── */
  .ps-divider {
    height: 1px;
    background: linear-gradient(90deg, #ddd 60%, transparent);
    margin-bottom: 28px;
  }

  /* ── stat cards ── */
  .ps-stats {
    display: flex;
    gap: 14px;
    margin-bottom: 28px;
  }
  .ps-stat {
    background: #fff;
    border: 1px solid #ebebeb;
    border-radius: 14px;
    padding: 16px 22px;
    flex: 1;
    box-shadow: 0 1px 8px rgba(0,0,0,0.04);
  }
  .ps-stat-num {
    font-family: 'DM Serif Display', serif;
    font-size: 1.7rem;
    color: #111;
    line-height: 1;
  }
  .ps-stat-label {
    font-size: 0.72rem;
    color: #999;
    margin-top: 4px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .ps-stat-green { color: #16a34a; }
  .ps-stat-blue  { color: #2563eb; }

  /* ── count chip ── */
  .ps-count {
    display: inline-flex;
    align-items: center;
    background: #eee;
    color: #666;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    padding: 3px 10px;
    border-radius: 100px;
    margin-left: 10px;
    vertical-align: middle;
    font-family: 'DM Sans', sans-serif;
  }

  /* ── table card ── */
  .ps-table-wrap {
    background: #fff;
    border-radius: 16px;
    border: 1px solid #ebebeb;
    overflow: hidden;
    box-shadow: 0 2px 20px rgba(0,0,0,0.04);
  }
  .ps-table { width: 100%; border-collapse: collapse; }
  .ps-table thead tr {
    background: #f2f1ee;
    border-bottom: 1px solid #e8e8e5;
  }
  .ps-table th {
    padding: 13px 22px;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #777;
    text-align: left;
  }
  .ps-table tbody tr {
    border-bottom: 1px solid #f0f0ee;
    transition: background 0.15s;
  }
  .ps-table tbody tr:last-child { border-bottom: none; }
  .ps-table tbody tr:hover { background: #faf9f7; }
  .ps-table td {
    padding: 15px 22px;
    font-size: 0.875rem;
    color: #333;
    vertical-align: middle;
  }

  /* ── id badge ── */
  .ps-id {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 28px;
    height: 28px;
    padding: 0 8px;
    border-radius: 8px;
    background: #f2f1ee;
    font-size: 0.78rem;
    font-weight: 600;
    color: #666;
  }

  .ps-emp-name { font-weight: 500; color: #111; }

  .ps-code {
    display: inline-block;
    background: #eff6ff;
    border-radius: 6px;
    padding: 2px 9px;
    font-size: 0.78rem;
    color: #1d4ed8;
    font-weight: 500;
    letter-spacing: 0.04em;
    border: 1px solid #dbeafe;
  }

  .ps-salary {
    font-family: 'DM Serif Display', serif;
    font-size: 1rem;
    color: #16a34a;
  }
  .ps-salary::before { content: '₹'; font-size: 0.8rem; margin-right: 1px; opacity: 0.7; }

  /* ── action buttons ── */
  .ps-actions { display: flex; gap: 6px; align-items: center; }
  .ps-action-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    border: 1.5px solid transparent;
    cursor: pointer;
    transition: all 0.15s;
    background: none;
  }
  .ps-action-btn.edit {
    border-color: #d6edd6;
    color: #2d7a2d;
    background: #f2faf2;
  }
  .ps-action-btn.edit:hover { background: #2d7a2d; color: #fff; border-color: #2d7a2d; }
  .ps-action-btn.del {
    border-color: #f5d5d5;
    color: #c0392b;
    background: #fdf3f3;
  }
  .ps-action-btn.del:hover { background: #c0392b; color: #fff; border-color: #c0392b; }

  /* ── tfoot ── */
  .ps-table tfoot tr {
    background: #f7f6f3;
    border-top: 2px solid #e8e8e5;
  }
  .ps-table tfoot td {
    padding: 14px 22px;
    font-size: 0.82rem;
    font-weight: 600;
    color: #555;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .ps-total-val {
    font-family: 'DM Serif Display', serif;
    font-size: 1.1rem;
    color: #111;
  }
  .ps-total-val::before { content: '₹'; font-size: 0.85rem; margin-right: 1px; opacity: 0.6; }

  /* ── empty ── */
  .ps-empty {
    text-align: center;
    padding: 60px 24px;
    color: #aaa;
    font-size: 0.9rem;
  }
  .ps-empty-icon { font-size: 2.5rem; margin-bottom: 10px; }

  /* ══════════════════════════════════
     MODAL
  ══════════════════════════════════ */
  .ps-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.28);
    backdrop-filter: blur(4px);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: fadeIn 0.18s ease;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  .ps-modal {
    background: #fff;
    border-radius: 20px;
    width: 100%;
    max-width: 520px;
    box-shadow: 0 24px 80px rgba(0,0,0,0.14);
    animation: slideUp 0.22s ease;
    overflow: hidden;
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .ps-modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 22px 28px 18px;
    border-bottom: 1px solid #f0f0ee;
  }
  .ps-modal-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.3rem;
    color: #111;
  }
  .ps-modal-close {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1.5px solid #e5e5e5;
    background: #f7f6f3;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #666;
    transition: all 0.15s;
    font-size: 0;
  }
  .ps-modal-close:hover { background: #111; border-color: #111; color: #fff; }

  .ps-modal-body { padding: 24px 28px; }

  .ps-field { margin-bottom: 18px; }
  .ps-label {
    display: block;
    font-size: 0.78rem;
    font-weight: 600;
    color: #666;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    margin-bottom: 7px;
  }
  .ps-input {
    width: 100%;
    padding: 10px 14px;
    border: 1.5px solid #e5e5e5;
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    color: #111;
    background: #fafaf9;
    transition: border-color 0.15s, box-shadow 0.15s;
    outline: none;
  }
  .ps-input:focus {
    border-color: #111;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(0,0,0,0.06);
  }

  .ps-modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    padding: 16px 28px 24px;
    border-top: 1px solid #f0f0ee;
  }
  .ps-btn-cancel {
    padding: 9px 20px;
    border-radius: 100px;
    border: 1.5px solid #e0e0e0;
    background: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    font-weight: 500;
    color: #555;
    cursor: pointer;
    transition: all 0.15s;
  }
  .ps-btn-cancel:hover { background: #f2f1ee; }
  .ps-btn-save {
    padding: 9px 24px;
    border-radius: 100px;
    border: none;
    background: #111;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    font-weight: 500;
    color: #fff;
    cursor: pointer;
    transition: all 0.15s;
    letter-spacing: 0.03em;
  }
  .ps-btn-save:hover { background: #333; transform: translateY(-1px); }

  .ps-fields-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 16px;
  }
  .ps-fields-grid .ps-field:last-child { grid-column: 1 / -1; }
`;

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6"/><path d="M14 11v6"/>
    <path d="M9 6V4h6v2"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const Payslip_my = ({ base_url }) => {
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ emp_name: "", emp_code: "", salary: "" });
  const [input, SetInput] = useState([]);
  const location = useLocation();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = isEdit ? `${base_url}/update_payslip-id/${editId}` : `${base_url}/payslip-store`;
    const method = isEdit ? axios.put : axios.post;
    method(url, formData, {
      headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
    }).then(() => {
      toast.success(isEdit ? "Payslip updated successfully" : "Payslip added successfully");
      setShowModal(false);
      return axios.get(base_url + "/payslip-get", {
        headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
      });
    }).then((res) => SetInput(res.data.data))
      .catch(() => toast.error("Something went wrong"));
  };

  function delete_by_id(delete_id) {
    axios.delete(base_url + `/payslip-delete/${delete_id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
    }).then(() => {
      toast.success(`Payslip #${delete_id} deleted`);
      axios.get(base_url + "/payslip-get", {
        headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
      }).then((res) => SetInput(res.data.data));
    });
  }

  const openEditModal = (payslip) => {
    setIsEdit(true);
    setEditId(payslip.id);
    setFormData({ emp_name: payslip.emp_name, emp_code: payslip.emp_code, salary: payslip.salary });
    setShowModal(true);
  };

  const closeModal = () => {
    setIsEdit(false);
    setEditId(null);
    setFormData({ emp_name: "", emp_code: "", salary: "" });
    setShowModal(false);
  };

  useEffect(() => {
    document.title = "Generate Payslip";
    axios.get(base_url + "/payslip-get", {
      headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
    }).then((res) => SetInput(res.data.data))
      .catch((err) => toast.error(err.response?.data?.message || "Server not reachable"));
  }, [base_url, location.state]);

  const totalSalary = input.reduce((sum, p) => sum + Number(p.salary), 0);

  return (
    <>
      <style>{styles}</style>

      <div className="ps-root">
        {/* header */}
        <div className="ps-header">
          <div>
            <div className="ps-title">
              Payslips
              {input.length > 0 && <span className="ps-count">{input.length} records</span>}
            </div>
            <div className="ps-subtitle">Access and generate employee payslips</div>
          </div>
          <button className="ps-btn-create" onClick={() => { setIsEdit(false); setShowModal(true); }}>
            <PlusIcon /> Generate Payslip
          </button>
        </div>

        <div className="ps-divider" />

        {/* stats */}
        <div className="ps-stats">
          <div className="ps-stat">
            <div className="ps-stat-num">{input.length}</div>
            <div className="ps-stat-label">Employees</div>
          </div>
          <div className="ps-stat">
            <div className="ps-stat-num ps-stat-green">₹{totalSalary.toLocaleString("en-IN")}</div>
            <div className="ps-stat-label">Total Payroll</div>
          </div>
          <div className="ps-stat">
            <div className="ps-stat-num ps-stat-blue">
              {input.length > 0 ? `₹${Math.round(totalSalary / input.length).toLocaleString("en-IN")}` : "—"}
            </div>
            <div className="ps-stat-label">Avg. Salary</div>
          </div>
        </div>

        {/* table */}
        <div className="ps-table-wrap">
          <table className="ps-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Employee Name</th>
                <th>Emp Code</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {input.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className="ps-empty">
                      <div className="ps-empty-icon">🧾</div>
                      No payslips yet. Generate your first one!
                    </div>
                  </td>
                </tr>
              ) : (
                input.map((payslip) => (
                  <tr key={payslip.id}>
                    <td><span className="ps-id">#{payslip.id}</span></td>
                    <td><span className="ps-emp-name">{payslip.emp_name}</span></td>
                    <td><span className="ps-code">{payslip.emp_code}</span></td>
                    <td><span className="ps-salary">{Number(payslip.salary).toLocaleString("en-IN")}</span></td>
                    <td>
                      <div className="ps-actions">
                        <button className="ps-action-btn edit" onClick={() => openEditModal(payslip)} title="Edit">
                          <EditIcon />
                        </button>
                        <button className="ps-action-btn del" onClick={() => delete_by_id(payslip.id)} title="Delete">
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
                  <td colSpan={3}>Total Payroll</td>
                  <td><span className="ps-total-val">{totalSalary.toLocaleString("en-IN")}</span></td>
                  <td />
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {/* modal */}
      {showModal && (
        <div className="ps-overlay" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="ps-modal">
            <div className="ps-modal-header">
              <div className="ps-modal-title">
                {isEdit ? "Edit Payslip" : "Generate Payslip"}
              </div>
              <button className="ps-modal-close" onClick={closeModal} title="Close">
                <CloseIcon />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="ps-modal-body">
                <div className="ps-fields-grid">
                  <div className="ps-field">
                    <label className="ps-label">Employee Name</label>
                    <input
                      className="ps-input"
                      type="text"
                      name="emp_name"
                      value={formData.emp_name}
                      onChange={handleChange}
                      placeholder="e.g. Arun Kumar"
                      required
                    />
                  </div>
                  <div className="ps-field">
                    <label className="ps-label">Employee Code</label>
                    <input
                      className="ps-input"
                      type="text"
                      name="emp_code"
                      value={formData.emp_code}
                      onChange={handleChange}
                      placeholder="e.g. EMP-1201"
                      required
                    />
                  </div>
                  <div className="ps-field">
                    <label className="ps-label">Salary (₹)</label>
                    <input
                      className="ps-input"
                      type="number"
                      name="salary"
                      value={formData.salary}
                      onChange={handleChange}
                      placeholder="e.g. 45000"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="ps-modal-footer">
                <button type="button" className="ps-btn-cancel" onClick={closeModal}>Cancel</button>
                <button type="submit" className="ps-btn-save">
                  {isEdit ? "Update" : "Generate"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ToastContainer pauseOnHover autoClose={3000} position="top-right" />
    </>
  );
};

export default Payslip_my;