import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Sparkles, Users, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button, Avatar, PageHeader } from '../../components/UI';
// import { fade } from '../../utils/animations';
// import './Dashboard.css';
import { activity } from '../../utils/mockData';


export function Dashboard() {
  const { user, workspaces, people, notifications } = useApp();
  return (
    <motion.div {...fade}>
      <PageHeader
        eyebrow="YOUR OVERVIEW"
        title={`Good ${new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, ${user?.name?.split(' ')[0] || 'there'}.`}
        description="A little overview of what your team is moving forward."
        action={
          <Button to="/workspaces/create" variant="dark">
            <Plus size={16} /> New workspace
          </Button>
        }
      />
      <div className="dashboard-grid">
        <div className="dashboard-main">
          <div className="dashboard-section-head">
            <div>
              <span className="eyebrow">YOUR SPACES</span>
              <h2>Pick up the thread.</h2>
            </div>
            <Link to="/workspaces/create">
              All workspaces <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="workspace-cards">
            {workspaces.map((w, i) => (
              <Link to={`/workspace/${w.id}`} className={`workspace-card wc-${i}`} key={w.id}>
                <div className="wc-top">
                  <span className="workspace-symbol">{w.icon}</span>
                  <MoreHorizontal size={18} />
                </div>
                <h3>{w.name}</h3>
                <p>{w.description}</p>
                <div className="wc-bottom">
                  <div className="avatar-stack">
                    <Avatar size="xs" person={people[0]} />
                    <Avatar size="xs" person={people[1]} />
                    <Avatar size="xs" person={people[2]} />
                  </div>
                  <span>
                    {w.members} members <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
            <Link to="/workspaces/join" className="join-card">
              <span>
                <Plus />
              </span>
              <b>Join a workspace</b>
              <small>Have an invite code?</small>
            </Link>
          </div>
          <div className="dashboard-section-head recent-head">
            <div>
              <span className="eyebrow">RECENT CONVERSATIONS</span>
              <h2>Keep the momentum.</h2>
            </div>
            <Link to="/messages">
              View all <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="recent-list">
            {[
              {
                ch: 'general',
                ws: 'Studio North',
                msg: 'NEXORA AI: Here are three ways to make onboarding feel more personal.',
                time: '9:45 AM',
                count: '2',
              },
              {
                ch: 'product',
                ws: 'Studio North',
                msg: 'Sarah: Added the latest frames to the board.',
                time: 'Yesterday',
                count: '',
              },
              {
                ch: 'launch-plan',
                ws: 'Launch Lab',
                msg: 'Jordan: Timeline is looking good.',
                time: 'Mon',
                count: '1',
              },
            ].map((m, i) => (
              <Link
                to={`/workspace/${i === 2 ? 'launch' : 'studio'}?channel=${m.ch}`}
                className="recent-row"
                key={m.ch}
              >
                <span className="recent-hash">#</span>
                <div>
                  <b>
                    {m.ch} <small>in {m.ws}</small>
                  </b>
                  <p>{m.msg}</p>
                </div>
                <time>{m.time}</time>
                {m.count && <i>{m.count}</i>}
              </Link>
            ))}
          </div>
        </div>
        <aside className="dashboard-aside">
          <div className="aside-widget">
            <div className="widget-head">
              <span className="eyebrow">TEAM PRESENCE</span>
              <span className="online-count">
                <i /> 3 online
              </span>
            </div>
            {people.map((p) => (
              <div className="member-row" key={p.id}>
                <Avatar size="sm" person={p} />
                <div>
                  <b>{p.name}</b>
                  <small>{p.online ? 'Active now' : 'Away'}</small>
                </div>
                <span className={p.online ? 'presence-on' : 'presence-off'} />
              </div>
            ))}
            <Link to="/workspace/studio/members" className="widget-link">
              View team <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="aside-widget activity-widget">
            <span className="eyebrow">RECENT ACTIVITY</span>
            {activity.map((a, i) => (
              <div className="activity-row" key={i}>
                <span className="activity-icon">
                  {i === 0 ? (
                    <FileText size={15} />
                  ) : i === 1 ? (
                    <Sparkles size={15} />
                  ) : (
                    <Users size={15} />
                  )}
                </span>
                <div>
                  <b>{a.title}</b>
                  <small>{a.detail}</small>
                  <time>{a.time}</time>
                </div>
              </div>
            ))}
          </div>
          <div className="ai-promo">
            <span>✳</span>
            <b>Have a thought?</b>
            <p>Bring your next question to the NEXORA assistant.</p>
            <Link to="/ai">
              Open AI assistant <ArrowUpRight size={14} />
            </Link>
          </div>
        </aside>
      </div>
    </motion.div>
  );
}