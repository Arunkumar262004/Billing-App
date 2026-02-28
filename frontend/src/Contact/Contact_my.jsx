import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const base_url_image = "http://127.0.0.1:8000";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .cl-root {
    font-family: 'DM Sans', sans-serif;
    background: #f7f6f3;
    min-height: 100vh;
    padding: 16px 28px 40px;
    color: #1a1a1a;
  }

  /* ── header ── */
  .cl-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  .cl-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.6rem;
    color: #111;
    line-height: 1;
  }
  .cl-subtitle {
    font-size: 0.78rem;
    color: #aaa;
    margin-top: 2px;
    font-weight: 400;
  }
  .cl-btn-create {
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
  .cl-btn-create:hover { background: #333; transform: translateY(-1px); color: #020101; }

  .cl-divider {
    height: 1px;
    background: linear-gradient(90deg, #ddd 60%, transparent);
    margin-bottom: 16px;
  }

  /* ── table wrapper ── */
  .cl-table-wrap {
    background: #fff;
    border-radius: 16px;
    border: 1px solid #ebebeb;
    overflow: hidden;
    box-shadow: 0 2px 20px rgba(0,0,0,0.04);
  }

  .cl-table { width: 100%; border-collapse: collapse; }
  .cl-table thead tr {
    background: #f2f1ee;
    border-bottom: 1px solid #e8e8e5;
  }
  .cl-table th {
    padding: 11px 20px;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #777;
    text-align: left;
  }
  .cl-table tbody tr {
    border-bottom: 1px solid #f0f0ee;
    transition: background 0.15s;
  }
  .cl-table tbody tr:last-child { border-bottom: none; }
  .cl-table tbody tr:hover { background: #faf9f7; }
  .cl-table td {
    padding: 12px 20px;
    font-size: 0.875rem;
    color: #333;
    vertical-align: middle;
  }

  .cl-avatar {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    object-fit: cover;
    border: 2px solid #eee;
    background: #f0f0ee;
    display: block;
  }

  .cl-id {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 26px;
    height: 26px;
    padding: 0 6px;
    border-radius: 7px;
    background: #f2f1ee;
    font-size: 0.76rem;
    font-weight: 600;
    color: #666;
  }

  .cl-name { font-weight: 500; color: #111; }

  .cl-code {
    display: inline-block;
    background: #f2f1ee;
    border-radius: 6px;
    padding: 2px 8px;
    font-size: 0.76rem;
    color: #666;
    font-weight: 500;
    letter-spacing: 0.03em;
  }

  .cl-mobile {
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.02em;
    color: #555;
  }

  .cl-actions { display: flex; gap: 6px; align-items: center; }
  .cl-action-btn {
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
  .cl-action-btn.edit   { border-color: #d6edd6; color: #2d7a2d; background: #f2faf2; }
  .cl-action-btn.edit:hover { background: #2d7a2d; color: #fff; border-color: #2d7a2d; }
  .cl-action-btn.del    { border-color: #f5d5d5; color: #c0392b; background: #fdf3f3; }
  .cl-action-btn.del:hover  { background: #c0392b; color: #fff; border-color: #c0392b; }
  .cl-action-btn.print  { border-color: #ddd; color: #555; background: #f7f7f7; }
  .cl-action-btn.print:hover { background: #111; color: #fff; border-color: #111; }

  .cl-empty {
    text-align: center;
    padding: 52px 20px;
    color: #aaa;
    font-size: 0.88rem;
  }
  .cl-empty-icon { font-size: 2rem; margin-bottom: 8px; }

  .cl-count {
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
    <path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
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
  const [Contacts, SetInput] = useState([]);
  const location = useLocation();

  function delete_by_id(delete_id) {
    axios.delete(base_url + `/contact-delete/${delete_id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
    }).then(() => {
      toast.success("Contact deleted successfully");
      axios.get(base_url + "/contact-data", {
        headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
      }).then((res) => SetInput(res.data.data));
    });
  }

  const downloadPDF = async (id) => {
    const res = await axios.get(`${base_url}/contact-pdf/${id}`, {
      responseType: "blob",
      headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
    });
    window.open(URL.createObjectURL(res.data), "_blank");
  };

  useEffect(() => {
    document.title = "Contacts";
    if (location.state?.type === "success") toast.success(location.state.message);
    else if (location.state?.type === "failed") toast.error(location.state.message);
    axios.get(base_url + "/contact-data", {
      headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
    }).then((res) => SetInput(res.data.data));
  }, [base_url, location.state]);

  return (
    <>
      <style>{styles}</style>
      <div className="cl-root">

        <div className="cl-header">
          <div>
            <div className="cl-title">
              Contacts
              {Contacts.length > 0 && <span className="cl-count">{Contacts.length}</span>}
            </div>
            <div className="cl-subtitle">View and manage your employee contacts</div>
          </div>
          <Link to="/contact-add" className="cl-btn-create">
            <PlusIcon /> New Contact
          </Link>
        </div>

        <div className="cl-divider" />

        <div className="cl-table-wrap">
          <table className="cl-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Photo</th>
                <th>Name</th>
                <th>Code</th>
                <th>Mobile</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {Contacts.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="cl-empty">
                      <div className="cl-empty-icon">👥</div>
                      No contacts yet. Create your first one!
                    </div>
                  </td>
                </tr>
              ) : (
                Contacts.map((contact) => (
                  <tr key={contact.id}>
                    <td><span className="cl-id">{contact.id}</span></td>
                    <td>
                      <img
                        className="cl-avatar"
                        src={`${base_url_image}/storage/contact/${contact.profile_image}`}
                        alt={contact.employee_name}
                      />
                    </td>
                    <td><span className="cl-name">{contact.employee_name}</span></td>
                    <td><span className="cl-code">{contact.employee_code}</span></td>
                    <td><span className="cl-mobile">{contact.mobile}</span></td>
                    <td>
                      <div className="cl-actions">
                        <Link to={`/contact-edit/${contact.id}`} className="cl-action-btn edit" title="Edit">
                          <EditIcon />
                        </Link>
                        <button onClick={() => delete_by_id(contact.id)} className="cl-action-btn del" title="Delete">
                          <TrashIcon />
                        </button>
                        <button onClick={() => downloadPDF(contact.id)} className="cl-action-btn print" title="Print PDF">
                          <PrintIcon />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <ToastContainer pauseOnHover autoClose={3000} position="top-right" />
      </div>
    </>
  );
};

export default Sales_my;