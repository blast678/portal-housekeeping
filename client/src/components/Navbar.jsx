import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const NAV_BG = "linear-gradient(90deg, #191e2b 70%, #ffd45442 120%)";
const GOLD = "#FFD454";
const NAV_HEIGHT = "62px";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/settings", label: "Settings" }
];

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { pathname } = useLocation();

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: NAV_BG,
      boxShadow: '0 2px 16px 0 #10153c19',
      padding: '0 32px',
      color: '#fff',
      minHeight: NAV_HEIGHT,
      position: 'sticky',
      top: 0,
      zIndex: 2000,
      fontFamily: "Poppins, Arial, sans-serif",
    }}>
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <span style={{
          fontWeight: 900,
          fontSize: "1.45rem",
          letterSpacing: '-1.5px',
          color: GOLD,
          textShadow: '0 2px 8px #FFD45477, 0 0 32px #FFD45424'
        }}>
          <span style={{
            background: GOLD,
            color: "#181f39",
            borderRadius: "7px",
            padding: "4px 12px",
            marginRight: "8px",
            fontWeight: 700,
            fontSize: "1.18rem",
            boxShadow: "0 1px 6px #FFD45422"
          }}>Premium</span>
          Housekeeping
        </span>
      </div>
      {/* Nav Links */}
      <div style={{
        display: "flex",
        gap: "10px",
        background: "#2325329c",
        borderRadius: "22px",
        padding: "5px 14px",
        boxShadow: "0 1px 8px #ffd45422"
      }}>
        {navLinks.map(link => (
          <Link
            key={link.to}
            to={link.to}
            style={{
              color: pathname === link.to ? GOLD : "#fff",
              backgroundColor: pathname === link.to ? "#ffd45422" : "transparent",
              textDecoration: 'none',
              fontWeight: 'bold',
              letterSpacing: '0.5px',
              borderRadius: "16px",
              fontSize: "1rem",
              padding: "7px 20px",
              transition: 'background 0.17s, color 0.17s',
              boxShadow: pathname === link.to ? "0 2px 5px #ffd45436" : "none",
            }}
            onMouseOver={e => {
              e.target.style.background = "#ffd45433";
              e.target.style.color = GOLD;
            }}
            onMouseOut={e => {
              e.target.style.background = pathname === link.to ? "#ffd45422" : "transparent";
              e.target.style.color = pathname === link.to ? GOLD : "#fff";
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>
      {/* Right User Info */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '18px',
        fontSize: "1.02rem"
      }}>
        {user && (
          <>
            <span style={{
              background: "#FFD45422",
              color: GOLD,
              padding: "7px 14px",
              borderRadius: "17px",
              fontWeight: 600,
              fontFamily: "inherit"
            }}>{user.name ? user.name : user.email}</span>
            <button
              onClick={logout}
              style={{
                padding: '7px 18px',
                background: `linear-gradient(90deg, #ff5858 35%, #FFD454 110%)`,
                border: 'none',
                borderRadius: '18px',
                color: '#1c1e25',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 1px 8px #ff585844',
                letterSpacing: "1px",
                marginLeft: "2px",
                fontSize: "1.02rem",
                transition: "background 0.17s"
              }}
              onMouseOver={e => e.target.style.background = "#FFD454"}
              onMouseOut={e => e.target.style.background = "linear-gradient(90deg, #ff5858 35%, #FFD454 110%)"}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
