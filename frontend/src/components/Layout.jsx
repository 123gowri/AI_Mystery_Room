import { ArrowUpRight, BookOpen, CircleHelp, FilePlus2, FolderOpen, LogOut, Menu, Search, Shield, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function Brand({ light = false }) { return <Link className={`brand ${light ? 'brand-light' : ''}`} to="/"><span className="brand-mark"><Search size={18} strokeWidth={1.7} /></span><span>CASEBOOK<small>AN AI MYSTERY ROOM</small></span></Link>; }

export default function Layout({ children, eyebrow, title, description, action }) {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = [{ to: '/dashboard', label: 'Overview', icon: BookOpen }, { to: '/create', label: 'New investigation', icon: FilePlus2 }, { to: '/dashboard', label: 'Case archive', icon: FolderOpen }];
  return <div className="app-shell">
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="sidebar-top"><Brand light /><button className="mobile-close icon-button" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav">{links.map(({ to, label, icon: Icon }, index) => <NavLink key={label} to={to} end={index === 0} onClick={() => setOpen(false)} className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}><Icon size={17} strokeWidth={1.7} /><span>{label}</span>{index === 1 && <span className="nav-arrow"><ArrowUpRight size={14} /></span>}</NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="tip-card"><div className="tip-top"><span className="tip-icon"><CircleHelp size={14} /></span><span>DETECTIVE'S NOTE</span></div><p>Every detail matters. Keep an eye out for contradictions.</p></div><div className="profile-row"><div className="avatar">{user?.name?.slice(0, 1)?.toUpperCase() || 'D'}</div><div className="profile-copy"><strong>{user?.name || 'Detective'}</strong><span>Investigator</span></div><button className="icon-button logout-button" title="Log out" onClick={() => { logout(); navigate('/'); }}><LogOut size={16} /></button></div></div>
    </aside>
    {open && <button className="mobile-backdrop" aria-label="Close navigation" onClick={() => setOpen(false)} />}
    <main className="main-area"><header className="topbar"><button className="mobile-menu icon-button" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={19} /></button><div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{eyebrow || 'Overview'}</strong></div><div className="topbar-right"><div className="secure-label"><Shield size={14} /> PRIVATE CASE FILES</div><div className="top-avatar">{user?.name?.slice(0, 1)?.toUpperCase() || 'D'}</div></div></header><div className="page-content">{(title || action) && <div className="page-heading"><div>{eyebrow && <div className="eyebrow"><span />{eyebrow}</div>}{title && <h1>{title}</h1>}{description && <p>{description}</p>}</div>{action && <div className="heading-action">{action}</div>}</div>}{children}</div><footer className="footer"><span>CASEBOOK <i>·</i> YOUR STORY. YOUR MYSTERY. YOUR INVESTIGATION.</span><span>CONFIDENTIAL · PRIVATE INVESTIGATION</span></footer></main>
  </div>;
}
