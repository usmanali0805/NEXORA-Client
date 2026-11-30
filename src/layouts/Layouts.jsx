import React, { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Home,
  MessageSquare,
  Users,
  Sparkles,
  Bell,
  Settings,
  Plus,
  ChevronDown,
  Hash,
  PanelLeftClose,
  Menu,
  X,
  LogOut,
  Search,
  Command,
  ArrowUpRight,
  LayoutGrid,
} from 'lucide-react';
import { Logo, Avatar, Button } from '../components/UI';
import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';
export function PublicLayout() {
  return (
    <div className="public-shell">
      <Outlet />
    </div>
  );
}
export function AuthLayout() {
  return (
    <div className="auth-shell">
      <div className="auth-aside">
        <Logo light />
        <div className="auth-art">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-core">
            <span>n</span>
          </div>
          <span className="orbit-label label-a">HUMAN INPUT</span>
          <span className="orbit-label label-b">AI THINKING</span>
          <span className="orbit-label label-c">SHARED CONTEXT</span>
        </div>
        <div className="auth-aside-copy">
          <span className="eyebrow">A BETTER WAY TO WORK</span>
          <h2>
            Ideas move
            <br />
            further <em>together.</em>
          </h2>
          <p>One shared space for the people and intelligence behind your best work.</p>
        </div>
        <span className="auth-copyright">© 2026 NEXORA STUDIO</span>
      </div>
      <div className="auth-main">
        <Outlet />
      </div>
    </div>
  );
}
export function AppLayout() {
  const { user, workspaces, activeWorkspace, setActiveWorkspace } = useApp();
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const navigate = useNavigate();
  const ws = workspaces.find((w) => w.id === activeWorkspace) || workspaces[0];
  const nav = [
    ['Overview', '/dashboard', Home],
    ['Messages', '/messages', MessageSquare],
    ['AI assistant', '/ai', Sparkles],
    ['Members', `/workspace/${ws?.id || 'studio'}/members`, Users],
    ['Notifications', '/notifications', Bell],
  ];
  function logout() {
    localStorage.removeItem('nexora-user');
    window.location.href = '/';
  }
  return (
    <div className="app-shell">
      <aside className={`app-sidebar ${mobile ? 'mobile-open' : ''}`}>
        <div className="sidebar-top">
          <Logo />
          <button className="mobile-close" onClick={() => setMobile(false)}>
            <X />
          </button>
        </div>
        <div className="workspace-switcher-wrap">
          <button className="workspace-switcher" onClick={() => setOpen(!open)}>
            <span className="workspace-symbol">{ws?.icon || '✳'}</span>
            <span className="workspace-switch-text">
              <b>{ws?.name || 'Your workspace'}</b>
              <small>Free workspace</small>
            </span>
            <ChevronDown size={15} />
          </button>
          {open && (
            <div className="switcher-menu">
              {workspaces.map((w) => (
                <button
                  key={w.id}
                  onClick={() => {
                    setActiveWorkspace(w.id);
                    setOpen(false);
                    navigate(`/workspace/${w.id}`);
                  }}
                >
                  <span>{w.icon}</span>
                  {w.name}
                  {w.id === activeWorkspace && <span>✓</span>}
                </button>
              ))}
              <Link to="/workspaces/create">
                <Plus size={14} /> Create workspace
              </Link>
            </div>
          )}
        </div>
        <span className="side-label">WORKSPACE</span>
        <nav className="side-nav">
          {nav.map(([label, path, Icon]) => (
            <NavLink
              key={label}
              to={path}
              onClick={() => setMobile(false)}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              <Icon size={17} />
              {label}
              {label === 'Notifications' && <i className="nav-unread" />}
            </NavLink>
          ))}
        </nav>
        <div className="side-section-head">
          <span className="side-label">CHANNELS</span>
          <Link to={`/workspace/${ws?.id || 'studio'}`} title="Open workspace">
            <Plus size={16} />
          </Link>
        </div>
        <nav className="side-nav channels">
          {(ws?.channels || []).map((ch) => (
            <NavLink key={ch} to={`/workspace/${ws.id}?channel=${ch}`}>
              <Hash size={16} />
              {ch}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span className="help-icon">✳</span>
            <div>
              <b>Make room for ideas.</b>
              <small>Invite your team to NEXORA.</small>
            </div>
            <button
              onClick={() => {
                navigator.clipboard?.writeText('NEXORA-TEAM');
                toast.success('Invite code copied');
              }}
            >
              <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="user-menu">
            <Avatar
              person={{
                name: user?.name,
                initials: user?.name
                  ?.split(' ')
                  .map((x) => x[0])
                  .join('')
                  .slice(0, 2),
                color: '#d6f36a',
              }}
            />
            <div>
              <b>{user?.name || 'Guest user'}</b>
              <small>{user?.email || 'guest@nexora.dev'}</small>
            </div>
            <button title="Log out" onClick={logout}>
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
      <main className="app-main">
        <header className="app-topbar">
          <button className="mobile-menu" onClick={() => setMobile(true)}>
            <Menu />
          </button>
          <div className="breadcrumb">
            Workspace <span>/</span> <b>{ws?.name || 'Overview'}</b>
          </div>
          <div className="topbar-actions">
            <button className="search-trigger" onClick={() => navigate('/messages')}>
              <Search size={15} /> Search <kbd>⌘ K</kbd>
            </button>
            <button className="topbar-icon" onClick={() => navigate('/notifications')}>
              <Bell size={17} />
              <i />
            </button>
            <Avatar
              size="sm"
              person={{
                name: user?.name,
                initials: user?.name
                  ?.split(' ')
                  .map((x) => x[0])
                  .join('')
                  .slice(0, 2),
                color: '#d6f36a',
              }}
            />
          </div>
        </header>
        <div className="app-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
export function WorkspaceLayout() {
  return <Outlet />;
}
