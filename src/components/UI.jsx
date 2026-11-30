import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Plus,
  Search,
  Command,
  Sparkles,
  PanelRightClose,
  PanelRightOpen,
  Hash,
  Users,
  MessageSquare,
  Settings,
  Bell,
  Home,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Send,
  Paperclip,
  Smile,
  MoreHorizontal,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Zap,
  Check,
  CircleHelp,
  LayoutGrid,
  UserRound,
  Bot,
  FileText,
} from 'lucide-react';
export const Logo = ({ light = false }) => (
  <Link to="/" className={`brand ${light ? 'brand-light' : ''}`}>
    <span className="brand-mark">n</span>
    <span>
      NEXORA<span className="brand-dot">.</span>
    </span>
  </Link>
);
export const Button = ({ children, variant = 'dark', to, onClick, className = '', ...props }) =>
  to ? (
    <Link to={to} className={`btn btn-${variant} ${className}`} {...props}>
      {children}
    </Link>
  ) : (
    <button onClick={onClick} className={`btn btn-${variant} ${className}`} {...props}>
      {children}
    </button>
  );
export const Avatar = ({ person, size = 'md' }) => (
  <span className={`avatar avatar-${size}`} style={{ background: person?.color || '#d6f36a' }}>
    {person?.initials || person?.name?.slice(0, 2) || 'U'}
    {person?.online && <i />}
  </span>
);
export function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function EmptyState({ icon: Icon = MessageSquare, title, description, action }) {
  return (
    <div className="empty-state">
      <span className="empty-icon">
        <Icon size={22} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  );
}
export const PageHeader = ({ eyebrow, title, description, action }) => (
  <div className="page-header">
    <div>
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
    {action}
  </div>
);
export const IconButton = ({ children, ...p }) => (
  <button className="icon-btn" {...p}>
    {children}
  </button>
);
