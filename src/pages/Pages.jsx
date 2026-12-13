import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Code2,
  Copy,
  FileText,
  Hash,
  Image,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Paperclip,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  Search,
  Send,
  Smile,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Users,
  X,
  AtSign,
  Lock,
  Mail,
  Eye,
  EyeOff,
  Command,
  Clock3,
  Activity,
  Settings,
  UserPlus,
  Bell,
  LogOut,
  Trash2,
  RefreshCw,
  PanelLeft,
  LayoutGrid,
  UserRound,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import toast from 'react-hot-toast';
import { useApp } from '../context/AppContext';
import { authService, aiService } from '../services/mockServices';
import {
  Logo,
  Button,
  Avatar,
  SectionTitle,
  PageHeader,
  EmptyState,
  IconButton,
} from '../components/UI';
import { activity } from '../data/mockData';
const UserIcon = UserRound;
const fade = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.22 },
};

function JoinWorkspace() {
  const [code, setCode] = useState('');
  const [done, setDone] = useState(false);
  return (
    <>
      <PageHeader
        eyebrow="JOIN THE CONVERSATION"
        title="Find your people."
        description="Enter the invite code shared by your workspace admin."
      />
      <div className="settings-card join-form">
        <span className="join-icon">↗</span>
        {done ? (
          <div className="success-panel">
            <span>
              <Check />
            </span>
            <h3>You're on the list.</h3>
            <p>Invitation accepted. Your workspace will appear in your dashboard.</p>
            <Button to="/dashboard">
              Go to dashboard <ArrowRight size={16} />
            </Button>
          </div>
        ) : (
          <>
            <label>
              Invitation code
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. NEXORA-TEAM"
              />
            </label>
            <button
              className="btn btn-dark"
              onClick={() => {
                if (code.trim().length < 4) toast.error('Enter a valid invitation code.');
                else {
                  setDone(true);
                  toast.success('Invitation accepted (demo)');
                }
              }}
            >
              Join workspace <ArrowRight size={16} />
            </button>
            <small>Demo mode: any code with 4 or more characters is accepted.</small>
          </>
        )}
      </div>
    </>
  );
}
function WorkspaceMembers() {
  const { people } = useApp();
  return (
    <>
      <PageHeader
        eyebrow="THE PEOPLE BEHIND THE WORK"
        title="Workspace members"
        description="Manage the people who make this workspace what it is."
        action={
          <Button variant="dark" onClick={() => toast.success('Invite link copied')}>
            <UserPlus size={16} /> Invite people
          </Button>
        }
      />
      <div className="members-table">
        <div className="members-table-head">
          <span>MEMBER</span>
          <span>ROLE</span>
          <span>STATUS</span>
          <span>ACTIONS</span>
        </div>
        {people.map((p) => (
          <div className="members-table-row" key={p.id}>
            <div>
              <Avatar person={p} />
              <span>
                <b>{p.name}</b>
                <small>{p.email}</small>
              </span>
            </div>
            <span className="role-pill">{p.role}</span>
            <span className="status-text">
              <i className={p.online ? 'on' : ''} />
              {p.online ? 'Online' : 'Offline'}
            </span>
            <button
              className="icon-btn"
              onClick={() => toast('Member management will be connected to the backend.')}
            >
              <MoreHorizontal />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

function SettingsPage() {
  const [theme, setTheme] = useState('Light');
  const [checks, setChecks] = useState([true, true, false]);
  return (
    <>
      <PageHeader
        eyebrow="MAKE IT YOURS"
        title="Settings"
        description="Tune your NEXORA experience to the way you work."
      />
      <div className="settings-layout">
        <aside className="settings-nav">
          <a className="selected" href="#appearance">
            Appearance
          </a>
          <a href="#notifications">Notifications</a>
          <a href="#privacy">Privacy</a>
          <a href="#ai-preferences">AI preferences</a>
          <a href="#account">Account</a>
        </aside>
        <div className="settings-sections">
          <section className="settings-card" id="appearance">
            <span className="eyebrow">APPEARANCE</span>
            <h3>A comfortable workspace.</h3>
            <p>Choose how NEXORA looks on this device.</p>
            <div className="theme-options">
              {['Light', 'Dark', 'System'].map((t) => (
                <button
                  onClick={() => setTheme(t)}
                  className={theme === t ? 'selected' : ''}
                  key={t}
                >
                  <span className={`theme-preview theme-${t.toLowerCase()}`} />
                  {t}
                  {theme === t && <Check size={14} />}
                </button>
              ))}
            </div>
          </section>
          <section className="settings-card" id="notifications">
            <span className="eyebrow">NOTIFICATIONS</span>
            <h3>Only the useful pings.</h3>
            {['Direct messages', 'Mentions and replies', 'Workspace activity'].map((x, i) => (
              <div className="toggle-row" key={x}>
                <span>{x}</span>
                <input
                  type="checkbox"
                  checked={checks[i]}
                  onChange={() => setChecks((a) => a.map((v, j) => (i === j ? !v : v)))}
                />
              </div>
            ))}
          </section>
          <section className="settings-card" id="ai-preferences">
            <span className="eyebrow">AI PREFERENCES</span>
            <h3>Give AI the right context.</h3>
            <p>These demo preferences will be saved when backend settings are connected.</p>
            <div className="toggle-row">
              <span>Use workspace context by default</span>
              <input type="checkbox" defaultChecked />
            </div>
            <div className="toggle-row">
              <span>Show AI suggestions while typing</span>
              <input type="checkbox" defaultChecked />
            </div>
          </section>
          <section className="settings-card danger-zone" id="account">
            <span className="eyebrow">ACCOUNT</span>
            <h3>Sign out of NEXORA.</h3>
            <p>Your local demo session will be cleared.</p>
            <Button
              variant="danger"
              onClick={() => {
                authService.logout();
                window.location.href = '/';
              }}
            >
              <LogOut size={16} /> Log out
            </Button>
          </section>
        </div>
      </div>
    </>
  );
}
function NotFound() {
  return (
    <div className="not-found">
      <span className="eyebrow">A LITTLE OFF COURSE</span>
      <div className="not-found-art">
        <span>4</span>
        <i>✳</i>
        <span>4</span>
      </div>
      <h1>
        This isn't the space
        <br />
        <em>you're looking for.</em>
      </h1>
      <p>The page may have moved, or the link might be out of date.</p>
      <Button to="/dashboard" variant="dark">
        Back to your workspace <ArrowRight size={16} />
      </Button>
    </div>
  );
}
function SearchPage() {
  return <Conversations />;
}
export {
  Landing,
  AuthPage,
  Dashboard,
  Workspace,
  AIChat,
  Conversations,
  CreateWorkspace,
  JoinWorkspace,
  WorkspaceMembers,
  Notifications,
  ProfileSettings,
  SettingsPage,
  NotFound,
  SearchPage,
};
