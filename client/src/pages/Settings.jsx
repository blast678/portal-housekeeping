import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';

// Fake FAQ data
const FAQ = [
  { q: "How do I change my password?", a: "Go to Profile > Update Password to set your new password." },
  { q: "How do I cancel a booking?", a: "Visit the Dashboard, find your booking, and click 'Cancel' on eligible bookings." },
  { q: "How can I contact support?", a: "Email us any time at support@premium.com or use the chat below." },
];

// * Helper: Tab control
function Tabs({ tabs, current, onTab }) {
  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 32 }}>
      {tabs.map(t => (
        <button
          key={t}
          style={{
            padding: "10px 20px",
            borderRadius: 19,
            background: current === t ? "#FFD454" : "#23253214",
            color: current === t ? "#232532" : "#282c34",
            fontWeight: 700,
            fontSize: '1.08rem',
            border: "none",
            cursor: "pointer",
            boxShadow: current === t ? "0 2px 8px #ffd45455" : undefined,
          }}
          onClick={() => onTab(t)}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

const Settings = () => {
  const { user, logout } = useContext(AuthContext);
  const [tab, setTab] = useState('Profile');
  // Profile
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [profileMsg, setProfileMsg] = useState('');
  // Addresses
  const [addresses, setAddresses] = useState([]); // [{id, label, details}]
  const [newAddr, setNewAddr] = useState('');
  const [addrMsg, setAddrMsg] = useState('');
  // FAQ & AI
  const [faqOpen, setFaqOpen] = useState(null);
  const [supportQ, setSupportQ] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  // Delete
  const [deleteMsg, setDeleteMsg] = useState('');

  // Mock API for addresses (replace with real API!)
  useEffect(() => {
    if (user) setAddresses([{ id: 1, label: "Home", details: "22 Garden Ave, Mumbai" }]);
  }, [user]);

  // Profile update
  const handleProfileUpdate = async () => {
    // Replace with real API call
    setProfileMsg('');
    // send PATCH/PUT to `/api/user`
    setTimeout(() => setProfileMsg("Profile updated!"), 600);
  };

  // Add address
  const handleAddrAdd = async () => {
    if (!newAddr.trim()) return;
    setAddresses(list => [...list, { id: Date.now(), label: `Address ${list.length + 1}`, details: newAddr }]);
    setNewAddr('');
    setAddrMsg("Address added!");
    setTimeout(() => setAddrMsg(''), 800);
  };

  // Remove address
  const handleAddrDel = (id) => {
    setAddresses(list => list.filter(a => a.id !== id));
    setAddrMsg("Address removed!");
    setTimeout(() => setAddrMsg(''), 800);
  };

  // AI Support mock (replace with Gemini API call)
  const handleAISupport = async () => {
    setAiAnswer('');
    setAiLoading(true);
    setTimeout(() => {
      setAiLoading(false);
      setAiAnswer("Our AI couldn't find a direct answer. Please contact support@premium.com for further help.");
    }, 1200);
  };

  // Delete data
  const handleDelete = async () => {
    // Replace endpoint with real user deletion route
    setDeleteMsg('');
    setTimeout(() => setDeleteMsg('Your account and all data have been deleted.'), 1100);
  };

  return (
    <div style={{ fontFamily: 'Poppins, Arial, sans-serif', background: "#f8fafb", minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 790, margin: '34px auto 60px', background: "#fff", padding: "38px 34px", borderRadius: 18, boxShadow: "0 2px 28px #10153c16" }}>
        
        <h1 style={{ fontSize: "2.4rem", color: "#232532", fontWeight: 800, marginBottom: 6 }}>
          Settings
        </h1>
        <p style={{ color: "#FFD454", fontWeight: 600, marginBottom: 18, fontSize: '1.11rem' }}>
          Manage your Premium account and preferences
        </p>
        <Tabs tabs={["Profile", "Addresses", "Help & Support", "Delete My Data"]} current={tab} onTab={setTab} />

        {/* PROFILE */}
        {tab === "Profile" && (
          <div>
            <h3>Personal Info</h3>
            <div style={{ display: "flex", gap: 22, marginTop: 16 }}>
              <div style={{ flex: 1 }}>
                <label>Name</label>
                <input value={name}
                  onChange={e => setName(e.target.value)}
                  style={{
                    width: "100%", padding: "10px",
                    borderRadius: 7, border: "1px solid #ccc",
                    marginBottom: 11, fontSize: "1.08rem"
                  }} />
              </div>
              <div style={{ flex: 1 }}>
                <label>Email (read-only)</label>
                <input disabled value={email}
                  style={{
                    width: "100%", padding: "10px",
                    borderRadius: 7, border: "1px solid #eee",
                    background: "#f7f7f7"
                  }} />
              </div>
            </div>
            <button
              onClick={handleProfileUpdate}
              style={{
                marginTop: 9,
                background: "#FFD454",
                color: "#232532",
                padding: "9px 28px",
                borderRadius: "7px",
                border: "none",
                fontWeight: 700,
                fontSize: "1.05rem",
                cursor: "pointer",
                boxShadow: "0 1px 10px #FFD45433"
              }}
            >Update Info</button>
            {profileMsg && (
              <p style={{ marginTop: "10px", color: "green" }}>{profileMsg}</p>
            )}
          </div>
        )}

        {/* ADDRESSES */}
        {tab === "Addresses" && (
          <div>
            <h3>Saved Addresses</h3>
            {(addresses.length === 0) ? <p>No addresses saved yet.</p> : (
              <ul style={{ padding: 0, marginBottom: 15 }}>
                {addresses.map(addr => (
                  <li key={addr.id} style={{ listStyle: "none", marginBottom: 13, background: "#f3f4f6", borderRadius: 6, padding: 15, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span><b>{addr.label}:</b> {addr.details}</span>
                    <button
                      onClick={() => handleAddrDel(addr.id)}
                      style={{ color: "#f85151", border: "none", background: "none", fontWeight: 700, cursor: 'pointer' }}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <input type="text"
              placeholder="Add new address"
              value={newAddr}
              onChange={e => setNewAddr(e.target.value)}
              style={{
                padding: '10px', width: '70%', borderRadius: 6, border: "1px solid #ccc"
              }}
            />
            <button
              onClick={handleAddrAdd}
              style={{
                background: "#282c34",
                color: "#FFD454",
                padding: "10px 16px",
                borderRadius: "7px",
                border: "none",
                fontWeight: 600,
                marginLeft: "10px",
                fontSize: "1.04rem"
              }}
            >Add Address</button>
            {addrMsg && <p style={{ marginTop: 9, color: "green" }}>{addrMsg}</p>}
          </div>
        )}

        {/* HELP & SUPPORT */}
        {tab === "Help & Support" && (
          <div>
            <h3>FAQs</h3>
            <ul style={{ padding: 0 }}>
              {FAQ.map((item, i) => (
                <li key={i} style={{ marginBottom: 18, background: "#fff8e1", borderRadius: 9, padding: 16 }}>
                  <div style={{ cursor: "pointer", fontWeight: 700 }} onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                    {item.q}
                  </div>
                  {faqOpen === i && (
                    <div style={{ marginTop: 7, color: "#232532bb" }}>{item.a}</div>
                  )}
                </li>
              ))}
            </ul>
            <hr style={{ marginTop: 26, marginBottom: 18 }} />
            <h4>Ask our Premium AI Assistant</h4>
            <input value={supportQ}
              onChange={e => setSupportQ(e.target.value)}
              placeholder="Type your support question"
              style={{
                padding: '10px', width: '70%', borderRadius: 6, border: "1px solid #ccc"
              }} />
            <button
              onClick={handleAISupport}
              style={{
                background: "#FFD454",
                color: "#232532",
                padding: "10px 18px",
                borderRadius: "7px",
                border: "none",
                fontWeight: 700,
                marginLeft: "10px",
                fontSize: "1.04rem"
              }}
              disabled={!supportQ.trim() || aiLoading}
            >Ask AI</button>
            {aiLoading && <span style={{ marginLeft: 10 }}>Loading...</span>}
            {aiAnswer && (
              <p style={{ marginTop: 10, color: "#282c34" }}>{aiAnswer}</p>
            )}
          </div>
        )}

        {/* DELETE */}
        {tab === "Delete My Data" && (
          <div>
            <h3 style={{ color: "#e95757" }}>Delete Account & Data</h3>
            <p>This action cannot be undone. All your records and saved information will be deleted.</p>
            <button
              onClick={handleDelete}
              style={{
                marginTop: 12,
                padding: "11px 31px",
                background: "linear-gradient(90deg,#fa5252 25%,#FFD454 150%)",
                border: "none",
                borderRadius: "11px",
                color: "#232532",
                fontWeight: 700,
                fontSize: "1.10rem",
                cursor: "pointer",
                boxShadow: "0 1px 8px #ffd45433"
              }}
            >Delete My Data</button>
            {deleteMsg && (
              <p style={{ marginTop: 10, color: "#e95757", fontWeight: 700 }}>
                {deleteMsg}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
