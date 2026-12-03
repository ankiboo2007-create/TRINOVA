import React from "react";
import { Leaf, X, Settings, ChevronRight, Recycle, LogOut } from "lucide-react";
import { navItems } from "../data/initialData";

function Sidebar({ active, setActive, role, setRole, mobileOpen, setMobileOpen, showNotice }) {
  return <>
    <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
      <div className="brand"><div className="brand-mark"><Leaf size={22} /></div><div><strong>TRINOVA</strong><span>GARBAGE IN, GUILT OUT.</span></div><button className="mobile-close icon-button" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={19}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <div className="role-switch"><span className="role-dot" /><select value={role} onChange={e => { setRole(e.target.value); showNotice(`Previewing ${e.target.value} workspace.`); }}><option>Donor</option><option>NGO</option><option>Admin</option></select></div>
      <nav className="nav-list"><div className="nav-caption">MENU</div>
        {navItems.map(item => { const Icon = item.icon; return <button key={item.id} className={`nav-link ${active === item.id ? "active" : ""}`} onClick={() => { setActive(item.id); setMobileOpen(false); }}><Icon size={18}/><span>{item.label}</span>{active === item.id && <ChevronRight size={15} className="nav-chevron"/>}</button>; })}
        <div className="nav-caption nav-caption-lower">PREFERENCES</div><button className="nav-link" onClick={() => showNotice("Settings page is a demo placeholder.")}><Settings size={18}/><span>Settings</span></button>
      </nav>
      <div className="sidebar-bottom"><div className="impact-mini"><div className="impact-icon"><Recycle size={18}/></div><strong>Small actions.<br/>Big impact.</strong><p>Every rescued meal counts towards a greener tomorrow.</p></div><div className="profile-row"><div className="avatar">T</div><div><strong>TRINOVA Team</strong><span>Hackathon demo</span></div><LogOut size={16} className="profile-exit"/></div></div>
    </aside>
    {mobileOpen && <div className="mobile-overlay" onClick={() => setMobileOpen(false)} />}
  </>;
}
export default Sidebar;
