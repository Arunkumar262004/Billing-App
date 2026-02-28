import React, { useEffect, useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";

const Dashboard = ({ base_url }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();

  const getInitials = (name) => {
    if (!name) return "U";
    return name.replace(/"/g, "").trim().split(" ")
      .filter(w => w.length > 0).map(w => w[0].toUpperCase()).slice(0, 2).join("");
  };

  useEffect(() => { document.title = "Dashboard"; }, []);

  function Log_out_session() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  }

  const navItems = [
    { path: "/dashboard", icon: "bi-grid-1x2-fill",    label: "Dashboard" },
    { path: "/Bill",      icon: "bi-receipt-cutoff",   label: "Billing"   },
    { path: "/contact",   icon: "bi-person-vcard-fill", label: "Contacts"  },
    { path: "/analytics", icon: "bi-graph-up",          label: "Analytics" },
  ];

  const [get_email, set_email] = useState(null);
  useEffect(() => {
    try {
      const userData = localStorage.getItem("user");
      const parsed = userData ? JSON.parse(userData) : "";
      set_email(parsed?.value);
    } catch { set_email(null); }
  }, []);

  const userName = get_email?.name || localStorage.getItem("user") || "User";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .db-wrap {
          display: flex;
          height: 100vh;
          background: #f7f6f3;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        /* ── sidebar ── */
        .db-sidebar {
          width: 64px;
          background: #111;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px 0;
          flex-shrink: 0;
        }

        .db-logo {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 28px;
          flex-shrink: 0;
        }
        .db-logo i { color: #111; font-size: 18px; }

        .db-nav {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
          width: 100%;
          padding: 0 10px;
        }

        .db-nav-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 11px;
          text-decoration: none;
          transition: background 0.15s;
          position: relative;
        }
        .db-nav-link i {
          font-size: 18px;
          color: #555;
          transition: color 0.15s;
        }
        .db-nav-link:hover { background: rgba(255,255,255,0.07) !important; }
        .db-nav-link:hover i { color: #ccc; }
        .db-nav-link.active { background: rgba(255,255,255,0.1); }
        .db-nav-link.active i { color: #fff; }
        .db-nav-link.active::before {
          content: '';
          position: absolute;
          left: -10px;
          width: 3px;
          height: 20px;
          background: #fff;
          border-radius: 0 3px 3px 0;
        }

        /* tooltip */
        .db-nav-link::after {
          content: attr(data-label);
          position: absolute;
          left: 54px;
          background: #222;
          color: #fff;
          font-size: 0.72rem;
          font-weight: 500;
          padding: 4px 10px;
          border-radius: 6px;
          white-space: nowrap;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.15s;
          letter-spacing: 0.02em;
        }
        .db-nav-link:hover::after { opacity: 1; }

        .db-logout {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 11px;
          background: none;
          border: none;
          cursor: pointer;
          transition: background 0.15s;
          margin-top: 8px;
        }
        .db-logout i { font-size: 18px; color: #555; transition: color 0.15s; }
        .db-logout:hover { background: rgba(239,68,68,0.12) !important; transform: none !important; box-shadow: none !important; }
        .db-logout:hover i { color: #ef4444; }

        /* ── right panel ── */
        .db-right {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        /* ── topbar ── */
        .db-topbar {
          height: 60px;
          background: #fff;
          border-bottom: 1px solid #ebebeb;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 28px;
          flex-shrink: 0;
        }

        .db-brand {
          font-family: 'DM Serif Display', serif;
          font-size: 1.3rem;
          color: #111;
          line-height: 1;
        }
        .db-brand-sub {
          font-size: 0.72rem;
          color: #bbb;
          margin-top: 1px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 400;
        }

        /* search */
        .db-search {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          background: #f7f6f3;
          border-radius: 10px;
          border: 1px solid #e8e8e5;
          min-width: 240px;
        }
        .db-search i { color: #bbb; font-size: 14px; }
        .db-search input {
          background: transparent;
          border: none;
          outline: none;
          color: #111;
          font-size: 0.82rem;
          font-family: 'DM Sans', sans-serif;
          width: 100%;
        }
        .db-search input::placeholder { color: #ccc; }
        .db-search kbd {
          padding: 2px 6px;
          background: #fff;
          border: 1px solid #e8e8e5;
          border-radius: 4px;
          font-size: 0.65rem;
          color: #aaa;
          font-family: monospace;
          flex-shrink: 0;
        }

        /* topbar right */
        .db-topbar-right { display: flex; align-items: center; gap: 10px; }

        .db-notif-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: #f7f6f3;
          border: 1px solid #e8e8e5;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          transition: background 0.15s;
        }
        .db-notif-btn:hover { background: #eee !important; transform: none !important; box-shadow: none !important; }
        .db-notif-btn i { color: #666; font-size: 17px; }
        .db-notif-dot {
          position: absolute;
          top: 8px; right: 8px;
          width: 8px; height: 8px;
          background: #ef4444;
          border-radius: 50%;
          border: 2px solid #fff;
        }

        .db-divider-v { width: 1px; height: 28px; background: #ebebeb; }

        /* user button */
        .db-user-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 6px 12px 6px 6px;
          background: #f7f6f3;
          border: 1px solid #e8e8e5;
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.15s;
          position: relative;
        }
        .db-user-btn:hover { background: #eee !important; transform: none !important; box-shadow: none !important; }

        .db-avatar {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          background: #111;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-weight: 600;
          font-size: 0.8rem;
          flex-shrink: 0;
        }
        .db-user-name {
          font-size: 0.82rem;
          font-weight: 600;
          color: #111;
          line-height: 1.2;
        }
        .db-user-role {
          font-size: 0.68rem;
          color: #aaa;
        }
        .db-user-btn i.chevron { color: #bbb; font-size: 12px; transition: transform 0.2s; }
        .db-user-btn i.chevron.open { transform: rotate(180deg); }

        /* dropdown */
        .db-dropdown {
          position: absolute;
          top: 52px;
          right: 0;
          width: 260px;
          background: #fff;
          border: 1px solid #ebebeb;
          border-radius: 14px;
          box-shadow: 0 12px 40px rgba(0,0,0,0.1);
          overflow: hidden;
          z-index: 200;
          animation: ddFade 0.15s ease;
        }
        @keyframes ddFade {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .db-dd-header {
          padding: 16px;
          border-bottom: 1px solid #f0f0ee;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .db-dd-avatar {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: #111;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-weight: 700;
          font-size: 0.9rem;
          flex-shrink: 0;
        }
        .db-dd-name { font-size: 0.88rem; font-weight: 600; color: #111; }
        .db-dd-email { font-size: 0.72rem; color: #aaa; margin-top: 1px; }
        .db-dd-role {
          display: inline-block;
          margin-top: 6px;
          padding: 2px 8px;
          background: #f2f1ee;
          border-radius: 100px;
          font-size: 0.65rem;
          font-weight: 600;
          color: #666;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .db-dd-items { padding: 6px; }
        .db-dd-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 8px;
          text-decoration: none;
          color: #555;
          font-size: 0.82rem;
          font-weight: 500;
          transition: background 0.12s;
          cursor: pointer;
          border: none;
          background: none;
          width: 100%;
          text-align: left;
        }
        .db-dd-item:hover { background: #f7f6f3 !important; transform: none !important; box-shadow: none !important; }
        .db-dd-item i { font-size: 16px; color: #aaa; width: 18px; }

        .db-dd-sep { height: 1px; background: #f0f0ee; margin: 4px 0; }
        .db-dd-item.logout { color: #ef4444; }
        .db-dd-item.logout i { color: #ef4444; }

        /* ── main ── */
        .db-main {
          flex: 1;
          overflow: auto;
          background: #f7f6f3;
        }
        .db-main::-webkit-scrollbar { width: 6px; }
        .db-main::-webkit-scrollbar-track { background: #f0f0ee; }
        .db-main::-webkit-scrollbar-thumb { background: #ddd; border-radius: 3px; }
      `}</style>

      <div className="db-wrap">
        {/* sidebar */}
        <aside className="db-sidebar">
          <div className="db-logo">
            <i className="bi bi-cloud-lightning-fill" />
          </div>

          <nav className="db-nav">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`db-nav-link${location.pathname === item.path ? " active" : ""}`}
                data-label={item.label}
                title={item.label}
              >
                <i className={`bi ${item.icon}`} />
              </Link>
            ))}
          </nav>

          <button className="db-logout" onClick={Log_out_session} title="Sign out">
            <i className="bi bi-box-arrow-right" />
          </button>
        </aside>

        {/* right */}
        <div className="db-right">
          {/* topbar */}
          <header className="db-topbar">
            <div>
              <div className="db-brand">Cloud Bill</div>
              <div className="db-brand-sub">Manage your business efficiently</div>
            </div>

            <div className="db-topbar-right">
              <div className="db-search">
                <i className="bi bi-search" />
                <input type="text" placeholder="Search anything..." />
                <kbd>⌘K</kbd>
              </div>

              <button className="db-notif-btn">
                <i className="bi bi-bell" />
                <span className="db-notif-dot" />
              </button>

              <div className="db-divider-v" />

              {/* user */}
              <div style={{ position: "relative" }}>
                <button className="db-user-btn" onClick={() => setShowUserMenu(!showUserMenu)}>
                  <div className="db-avatar">{getInitials(userName)}</div>
                  <div>
                    <div className="db-user-name">{userName}</div>
                    <div className="db-user-role">Administrator</div>
                  </div>
                  <i className={`bi bi-chevron-down chevron${showUserMenu ? " open" : ""}`} />
                </button>

                {showUserMenu && (
                  <div className="db-dropdown">
                    <div className="db-dd-header">
                      <div className="db-dd-avatar">{getInitials(userName)}</div>
                      <div>
                        <div className="db-dd-name">{userName}</div>
                        <div className="db-dd-email">{get_email?.email || "—"}</div>
                        <div className="db-dd-role">Administrator</div>
                      </div>
                    </div>

                    <div className="db-dd-items">
                      <Link to="/my-account" className="db-dd-item" onClick={() => setShowUserMenu(false)}>
                        <i className="bi bi-person" /> My Profile
                      </Link>
                      <Link to="/settings" className="db-dd-item" onClick={() => setShowUserMenu(false)}>
                        <i className="bi bi-gear" /> Account Settings
                      </Link>
                      <Link to="/billing" className="db-dd-item" onClick={() => setShowUserMenu(false)}>
                        <i className="bi bi-credit-card" /> Billing & Plans
                      </Link>
                      <Link to="/help" className="db-dd-item" onClick={() => setShowUserMenu(false)}>
                        <i className="bi bi-question-circle" /> Help & Support
                      </Link>
                      <div className="db-dd-sep" />
                      <button className="db-dd-item logout" onClick={Log_out_session}>
                        <i className="bi bi-box-arrow-right" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* content */}
          <main className="db-main">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
};

export default Dashboard;