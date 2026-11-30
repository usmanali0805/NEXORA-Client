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
function Landing() {
  const hero = useRef(null);
  const artRef = useRef(null);
  const handleLiftMove = (event) => {
    if (
      event.pointerType === 'touch' ||
      !window.matchMedia(
        '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      ).matches
    )
      return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      '--lift-y',
      `${(0.5 - (event.clientY - rect.top) / rect.height) * 18}px`,
    );
  };
  const resetLift = (event) => event.currentTarget.style.setProperty('--lift-y', '0px');
  const handleArtMove = (event) => {
    if (!artRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = artRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const mx = (x - 0.5) * 2;
    const my = (y - 0.5) * 2;
    const el = artRef.current;
    el.style.setProperty('--pointer-x', `${x * 100}%`);
    el.style.setProperty('--pointer-y', `${y * 100}%`);
    el.style.setProperty('--tilt-x', `${my * -5}deg`);
    el.style.setProperty('--tilt-y', `${mx * 6}deg`);
    el.style.setProperty('--move-x', `${mx * 13}px`);
    el.style.setProperty('--move-y', `${my * 13}px`);
    el.classList.add('is-interacting');
  };
  const resetArt = () => {
    if (!artRef.current) return;
    const el = artRef.current;
    el.style.setProperty('--pointer-x', '50%');
    el.style.setProperty('--pointer-y', '50%');
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--move-x', '0px');
    el.style.setProperty('--move-y', '0px');
    el.classList.remove('is-interacting');
  };
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker', { y: 20, opacity: 0, duration: 0.8, delay: 0.1 });
      gsap.from('.hero-title-line', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power4.out',
        delay: 0.2,
      });
      gsap.from('.hero-art', {
        scale: 0.9,
        opacity: 0,
        duration: 1.1,
        delay: 0.4,
        ease: 'power3.out',
      });
    }, hero);
    return () => ctx.revert();
  }, []);
  return (
    <div className="landing" ref={hero}>
      <header className="public-nav">
        <Logo />
        <nav>
          <a href="#product">Product</a>
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#about">About</a>
        </nav>
        <div className="nav-cta">
          <Link to="/login" className="nav-login">
            Log in
          </Link>
          <Button to="/register" variant="dark">
            Get started <ArrowUpRight size={15} />
          </Button>
        </div>
      </header>
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="live-dot" /> A SHARED SPACE FOR WHAT'S NEXT
          </div>
          <h1>
            <span className="hero-title-line">Work Together.</span>
            <span className="hero-title-line hero-title-second">
              Think <em>Beyond.</em>
            </span>
          </h1>
          <p>
            Your team conversations and artificial intelligence, connected in one intelligent
            workspace.
          </p>
          <div className="hero-actions">
            <Button to="/register" variant="lime">
              Start collaborating <ArrowUpRight size={17} />
            </Button>
            <a href="#product" className="text-link">
              Explore the experience <ArrowRight size={16} />
            </a>
          </div>
          <div className="hero-social-proof">
            <div className="avatar-stack">
              <Avatar size="sm" person={{ initials: 'AM', color: '#d7e7a1' }} />
              <Avatar size="sm" person={{ initials: 'SC', color: '#f2c6a8' }} />
              <Avatar size="sm" person={{ initials: 'JL', color: '#c8d7ed' }} />
            </div>
            <span>
              Good ideas happen <b>together.</b>
            </span>
          </div>
        </div>
        <div
          className="hero-art"
          ref={artRef}
          onPointerMove={handleArtMove}
          onPointerLeave={resetArt}
          onPointerCancel={resetArt}
        >
          <div className="hero-art-grid" />
          <span className="art-cursor-glow" aria-hidden="true" />
          <div className="art-orbit art-orbit-1" />
          <div className="art-orbit art-orbit-2" />
          <div className="art-center">
            <span className="art-n">n</span>
            <span className="art-center-ring" />
          </div>
          <div className="float-note note-one">
            <span className="note-avatar">A</span>
            <div>
              <b>Alex Morgan</b>
              <small>Let's bring this together.</small>
            </div>
            <span className="note-time">now</span>
          </div>
          <div className="float-note note-two">
            <span className="ai-mini">✳</span>
            <div>
              <b>NEXORA AI</b>
              <small>Here's a thought...</small>
            </div>
            <span className="note-pulse" />
          </div>
          <div className="float-chip chip-one">✦ Shared thinking</div>
          <div className="float-chip chip-two">
            <span className="live-dot" /> 04 online
          </div>
          <span className="art-caption">HUMAN × AI / IN SYNC</span>
        </div>
        <div className="hero-index">
          01 <span /> 04
        </div>
      </section>
      <section className="marquee-strip">
        <div className="marquee-track">
          {[0, 1].map((i) => (
            <div className="marquee-group" aria-hidden={i === 1 ? true : undefined} key={i}>
              <span>THINK IN COMPANY</span>
              <i aria-hidden="true">✳</i>
              <span>BUILD WITH CONTEXT</span>
              <i aria-hidden="true">✳</i>
              <span>MAKE IDEAS MOVE</span>
              <i aria-hidden="true">✳</i>
            </div>
          ))}
        </div>
      </section>
      <section
        id="product"
        className="product-section section-pad"
        onPointerMove={handleLiftMove}
        onPointerLeave={resetLift}
        onPointerCancel={resetLift}
      >
        <div className="section-intro-row">
          <SectionTitle
            eyebrow="THE WORKSPACE, REIMAGINED"
            title={
              <>
                The best ideas don't
                <br />
                happen in isolation.
              </>
            }
            description="NEXORA brings your people, conversations and AI into one continuous flow — so context never gets lost between the thinking and the doing."
          />
          <span className="section-side-note">
            01 / PRODUCT
            <br />
            BUILT FOR THE WAY
            <br />
            TEAMS THINK NOW.
          </span>
        </div>
        <div className="product-demo mouse-lift">
          <div className="demo-top">
            <div className="demo-brand">
              <span>✳</span> Studio North <small> / general</small>
            </div>
            <div className="demo-presence">
              <Avatar size="xs" person={{ initials: 'AM', color: '#d7e7a1' }} />
              <Avatar size="xs" person={{ initials: 'SC', color: '#f2c6a8' }} />
              <Avatar size="xs" person={{ initials: 'JL', color: '#c8d7ed' }} />
              <span>3 here now</span>
            </div>
            <span className="demo-live">
              <i /> LIVE WORKSPACE
            </span>
          </div>
          <div className="demo-body">
            <div className="demo-rail">
              <span className="rail-logo">n</span>
              <span className="rail-active">
                <Hash />
              </span>
              <Hash />
              <MessageCircle />
              <Users />
              <Settings />
            </div>
            <div className="demo-channel">
              <div className="demo-channel-head">
                <b># general</b>
                <span>
                  4 members <span className="live-dot" />
                </span>
              </div>
              <div className="demo-message">
                <Avatar size="sm" person={{ initials: 'AM', color: '#d7e7a1' }} />
                <div>
                  <b>
                    Alex Morgan <small>9:41 AM</small>
                  </b>
                  <p>
                    Morning team! What if we made the first-run experience feel more like a
                    conversation?
                  </p>
                </div>
              </div>
              <div className="demo-message">
                <Avatar size="sm" person={{ initials: 'SC', color: '#f2c6a8' }} />
                <div>
                  <b>
                    Sarah Chen <small>9:42 AM</small>
                  </b>
                  <p>
                    Love that. <span className="mention">@AI</span> any ideas for the opening
                    moment?
                  </p>
                </div>
              </div>
              <div className="demo-ai">
                <div className="ai-avatar">✳</div>
                <div>
                  <b>
                    NEXORA AI <small>9:42 AM · ASSISTANT</small>
                  </b>
                  <p>
                    Start with a question that invites people to share what they're here to make. A
                    little context creates a much more personal beginning.
                  </p>
                  <div className="ai-tags">
                    <span>Context-aware</span>
                    <span>Team discussion</span>
                  </div>
                </div>
              </div>
              <div className="demo-compose">
                <span>Message #general...</span>
                <span>＋</span>
                <b>↑</b>
              </div>
            </div>
            <div className="demo-context">
              <b>In this conversation</b>
              <div className="context-count">
                <span className="live-dot" /> 3 online
              </div>
              {['Alex Morgan', 'Sarah Chen', 'Jordan Lee'].map((n, i) => (
                <div className="context-person" key={n}>
                  <Avatar
                    size="xs"
                    person={{
                      initials: n
                        .split(' ')
                        .map((x) => x[0])
                        .join(''),
                      color: ['#d7e7a1', '#f2c6a8', '#c8d7ed'][i],
                    }}
                  />
                  <span>{n}</span>
                  <i />
                </div>
              ))}
              <div className="context-divider" />
              <b>AI context</b>
              <p>Using messages in #general to keep answers relevant.</p>
              <span className="context-pill">Conversation aware</span>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="features-section section-pad">
        <div className="features-heading">
          <SectionTitle
            eyebrow="ONE CONNECTED TOOLKIT"
            title={
              <>
                Everything in sync.
                <br />
                <em>Nothing</em> out of context.
              </>
            }
          />
          <p>From the quick question to the big decision, keep every part of the work connected.</p>
        </div>
        <div className="feature-editorial">
          <div
            className="feature-large"
            onPointerMove={handleLiftMove}
            onPointerLeave={resetLift}
            onPointerCancel={resetLift}
          >
            <div className="feature-visual visual-collab mouse-lift">
              <div className="collab-ring" />
              <div className="collab-person cp-a">A</div>
              <div className="collab-person cp-b">S</div>
              <div className="collab-person cp-c">J</div>
              <span className="collab-center">✳</span>
              <span className="visual-caption">PEOPLE IN THE SAME FLOW</span>
            </div>
            <span className="feature-number">01 — COLLABORATE</span>
            <h3>
              Real-time, without
              <br />
              the noise.
            </h3>
            <p>
              Shared channels, direct conversations and live team presence keep everyone moving in
              the same direction.
            </p>
          </div>
          <div className="feature-stack">
            <div
              className="feature-small"
              onPointerMove={handleLiftMove}
              onPointerLeave={resetLift}
              onPointerCancel={resetLift}
            >
              <div className="feature-visual visual-ai mouse-lift">
                <div className="ai-visual-core">✳</div>
                <div className="ai-visual-line line-a" />
                <div className="ai-visual-line line-b" />
                <span>ASK ANYTHING. KEEP THE CONTEXT.</span>
              </div>
              <span className="feature-number">02 — THINK WITH AI</span>
              <h3>An assistant in the room.</h3>
              <p>
                Bring AI into the conversation with @AI, or step into a focused assistant workspace.
              </p>
            </div>
            <div
              className="feature-small feature-small-bottom"
              onPointerMove={handleLiftMove}
              onPointerLeave={resetLift}
              onPointerCancel={resetLift}
            >
              <div className="mini-files mouse-lift">
                <div>
                  <FileText />
                  <span>Project-brief.pdf</span>
                  <small>2.4 MB</small>
                </div>
                <div>
                  <Code2 />
                  <span>api-client.js</span>
                  <small>4 KB</small>
                </div>
                <div>
                  <Image />
                  <span>moodboard.png</span>
                  <small>1.8 MB</small>
                </div>
              </div>
              <span className="feature-number">03 — SHARE THE WORK</span>
              <h3>Context travels with you.</h3>
              <p>Files, images and code snippets live alongside the decisions they help make.</p>
            </div>
          </div>
        </div>
        <div className="feature-footnotes">
          <span>04 / SHARED WORKSPACES</span>
          <span>05 / TEAM PRESENCE</span>
          <span>06 / CONTEXTUAL AI</span>
          <span>07 / FLEXIBLE COMMUNICATION</span>
        </div>
      </section>
      <section id="how" className="how-section section-pad">
        <div className="how-heading">
          <SectionTitle
            eyebrow="A SIMPLE START"
            title={
              <>
                From first hello
                <br />
                to <em>flow state.</em>
              </>
            }
          />
          <p>A shared space takes minutes to set up. The momentum is yours to build.</p>
        </div>
        <div className="steps">
          <div className="step">
            <span className="step-no">01</span>
            <div className="step-icon">
              <LayoutGrid />
            </div>
            <h3>Create a workspace</h3>
            <p>
              Give your project a home. Bring channels, conversations and context together in one
              place.
            </p>
            <span className="step-line" />
          </div>
          <div className="step">
            <span className="step-no">02</span>
            <div className="step-icon">
              <Users />
            </div>
            <h3>Invite your people</h3>
            <p>
              Bring the right minds into the room. Share a workspace and start building momentum.
            </p>
            <span className="step-line" />
          </div>
          <div className="step">
            <span className="step-no">03</span>
            <div className="step-icon">
              <Sparkles />
            </div>
            <h3>Think with your team + AI</h3>
            <p>
              Talk it through, ask @AI, share what you're making and move from thought to action.
            </p>
          </div>
        </div>
      </section>
      <section className="showcase-section section-pad">
        <div className="showcase-copy">
          <span className="eyebrow">A DIFFERENT KIND OF TEAMMATE</span>
          <h2>
            Good questions
            <br />
            make <em>better work.</em>
          </h2>
          <p>
            AI belongs where the work happens. Mention it in a conversation, give it the context,
            and let the whole team build on the answer.
          </p>
          <Button to="/register" variant="lime">
            Try the workspace <ArrowUpRight size={16} />
          </Button>
        </div>
        <div className="showcase-chat">
          <div className="showcase-chat-head">
            <span>✳</span>
            <b>Studio North</b>
            <small># engineering</small>
            <i />
            <span>3 online</span>
          </div>
          <div className="showcase-msg">
            <Avatar size="sm" person={{ initials: 'AM', color: '#d7e7a1' }} />
            <div>
              <b>
                Alex <small>10:12</small>
              </b>
              <p>
                <span className="mention">@AI</span> Explain how WebSockets maintain a persistent
                connection.
              </p>
            </div>
          </div>
          <div className="showcase-msg ai">
            <span className="ai-avatar">✳</span>
            <div>
              <b>
                NEXORA AI <small>10:12 · RESPONDED</small>
              </b>
              <p>
                WebSockets establish a persistent, bidirectional connection between a client and
                server, allowing both sides to exchange messages without repeatedly creating HTTP
                requests.
              </p>
              <span className="response-tag">✦ Team context included</span>
            </div>
          </div>
          <div className="showcase-msg">
            <Avatar size="sm" person={{ initials: 'SC', color: '#f2c6a8' }} />
            <div>
              <b>
                Sarah <small>10:13</small>
              </b>
              <p>Perfect. We can use this for our group chat.</p>
            </div>
          </div>
          <div className="showcase-compose">
            Message #engineering... <span>↑</span>
          </div>
        </div>
      </section>
      <section className="final-cta section-pad" id="about">
        <span className="eyebrow">MAKE SPACE FOR WHAT'S NEXT</span>
        <h2>
          Better conversations.
          <br />
          <em>Smarter collaboration.</em>
        </h2>
        <Button to="/register" variant="lime">
          Get started <ArrowUpRight size={17} />
        </Button>
        <span className="cta-stamp">
          N / 01
          <br />
          NEXORA
          <br />
          COLLECTIVE
        </span>
      </section>
      <footer className="public-footer">
        <Logo />
        <span>© 2026 NEXORA. MADE FOR THE WORK AHEAD.</span>
        <div>
          <a href="#product">Product</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <Link to="/login">Log in</Link>
          <Link to="/register">Get started ↗</Link>
        </div>
      </footer>
    </div>
  );
}
function AuthPage({ mode }) {
  const nav = useNavigate();
  const { setUser } = useApp();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const register = mode === 'register';
  const forgot = mode === 'forgot';
  const reset = mode === 'reset';
  async function submit(e) {
    e.preventDefault();
    if (register && pw !== confirm) {
      toast.error('Passwords do not match.');
      return;
    }
    if ((register || reset) && pw.length < 6) {
      toast.error('Use at least 6 characters for your password.');
      return;
    }
    setLoading(true);
    try {
      if (mode === 'login' || register) {
        const u = register
          ? await authService.register(name, email, pw)
          : await authService.login(email, pw);
        setUser(u);
        toast.success(register ? 'Account created' : 'Welcome back');
        nav('/dashboard');
      } else {
        await new Promise((r) => setTimeout(r, 600));
        setDone(true);
        toast.success('Request completed');
      }
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <motion.div {...fade} className="auth-form-wrap">
      <Link to="/" className="auth-mobile-logo">
        <Logo />
      </Link>
      <div className="auth-form-heading">
        <span className="eyebrow">
          {register
            ? 'YOUR NEXT CHAPTER STARTS HERE'
            : forgot
              ? 'ACCOUNT RECOVERY'
              : reset
                ? 'SECURE YOUR ACCOUNT'
                : 'WELCOME BACK'}
        </span>
        <h1>
          {register
            ? 'Create your space.'
            : forgot
              ? 'Reset your password.'
              : reset
                ? 'Choose a new password.'
                : 'Good to see you.'}
        </h1>
        <p>
          {register
            ? 'Bring your people and ideas together.'
            : forgot
              ? 'We’ll send you a link to get back into your account.'
              : reset
                ? 'Make it strong, memorable and yours.'
                : 'Pick up where your team left off.'}
        </p>
      </div>
      {done ? (
        <div className="success-panel">
          <span>
            <Check />
          </span>
          <h3>{forgot ? 'Check your inbox' : 'Password updated'}</h3>
          <p>
            {forgot
              ? 'If an account exists for this email, a reset link is on its way.'
              : 'Your password has been changed successfully.'}
          </p>
          <Button to="/login" variant="dark">
            Back to login <ArrowRight size={16} />
          </Button>
        </div>
      ) : (
        <form className="auth-form" onSubmit={submit}>
          {register && (
            <label>
              Full name
              <div className="field">
                <UserIcon />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                />
              </div>
            </label>
          )}
          <label>
            Email address
            <div className="field">
              <Mail size={17} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
              />
            </div>
          </label>
          {!forgot && (
            <label>
              {reset ? 'New password' : 'Password'}
              <div className="field">
                <Lock size={17} />
                <input
                  type={show ? 'text' : 'password'}
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  placeholder="At least 6 characters"
                  required
                  minLength={6}
                />
                <button type="button" onClick={() => setShow(!show)}>
                  {show ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>
          )}
          {register && (
            <label>
              Confirm password
              <div className="field">
                <Lock size={17} />
                <input
                  type={show ? 'text' : 'password'}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Enter password again"
                  required
                />
              </div>
            </label>
          )}
          {mode === 'login' && (
            <div className="form-options">
              <label className="check-label">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />{' '}
                Remember me
              </label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>
          )}
          {register && (
            <label className="check-label terms">
              <input type="checkbox" required /> I agree to the{' '}
              <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.
            </label>
          )}
          <button className="btn btn-dark auth-submit" disabled={loading}>
            {loading
              ? 'Please wait…'
              : register
                ? 'Create account'
                : forgot
                  ? 'Send reset link'
                  : reset
                    ? 'Save new password'
                    : 'Log in'}{' '}
            <ArrowRight size={16} />
          </button>
          {mode === 'login' && (
            <>
              <div className="auth-divider">
                <span /> or continue with <span />
              </div>
              <button
                type="button"
                className="google-btn"
                onClick={() =>
                  toast('Google sign-in will be connected with the backend.', { icon: 'ℹ️' })
                }
              >
                <b>G</b> Continue with Google
              </button>
            </>
          )}
        </form>
      )}
      <div className="auth-switch">
        {register
          ? 'Already have an account?'
          : mode === 'login'
            ? "Don't have an account?"
            : 'Remembered your password?'}{' '}
        <Link to={register || mode !== 'login' ? '/login' : '/register'}>
          {register || mode !== 'login' ? 'Log in' : 'Create account'}
        </Link>
      </div>
    </motion.div>
  );
}
function Dashboard() {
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
function Workspace() {
  const { workspaceId } = useParams();
  const { workspaces, setWorkspaces, people, messages, setMessages, setActiveWorkspace } = useApp();
  const ws = workspaces.find((w) => w.id === workspaceId) || workspaces[0];
  const [params] = useSearchParams();
  const [channel, setChannel] = useState(params.get('channel') || 'general');
  const [text, setText] = useState('');
  const [panel, setPanel] = useState(true);
  const [tab, setTab] = useState('members');
  const [typing, setTyping] = useState(false);
  const [mobilePanel, setMobilePanel] = useState(false);
  const list = messages.filter((m) => (m.channel || 'general') === channel);
  useEffect(() => {
    setChannel(params.get('channel') || 'general');
    setActiveWorkspace(workspaceId);
  }, [params, workspaceId, setActiveWorkspace]);
  const send = async () => {
    if (!text.trim()) return;
    const body = text.trim();
    const msg = {
      id: Date.now(),
      user: 'You',
      initials: 'YO',
      color: '#d6f36a',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: body,
      channel,
      reactions: [],
    };
    setMessages((old) => [...old, msg]);
    setText('');
    if (/@ai/i.test(body)) {
      setTyping(true);
      const reply = await aiService.reply(body.replace(/@ai/gi, '').trim());
      setMessages((old) => [
        ...old,
        {
          id: Date.now() + 1,
          user: 'NEXORA AI',
          initials: 'N',
          color: '#d6f36a',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: reply,
          channel,
          ai: true,
          reactions: [],
        },
      ]);
      setTyping(false);
    }
  };
  const react = (id) =>
    setMessages((old) =>
      old.map((m) => (m.id === id ? { ...m, reactions: [...(m.reactions || []), '🙌 1'] } : m)),
    );
  const channelCreate = () => {
    const name = prompt('New channel name');
    if (name?.trim()) {
      setWorkspaces((old) =>
        old.map((w) =>
          w.id === ws.id
            ? { ...w, channels: [...w.channels, name.trim().toLowerCase().replace(/\s+/g, '-')] }
            : w,
        ),
      );
      toast.success('Channel created');
    }
  };
  return (
    <div className="workspace-view">
      <div className="chat-main">
        <div className="chat-header">
          <div className="chat-title">
            <span className="channel-hash">#</span>
            <div>
              <h2>{channel}</h2>
              <p>
                {channel === 'general'
                  ? 'The place for everything happening across the team.'
                  : `The ${channel} conversation.`}
              </p>
            </div>
          </div>
          <div className="chat-header-actions">
            <div className="chat-avatars">
              <Avatar size="xs" person={people[0]} />
              <Avatar size="xs" person={people[1]} />
              <Avatar size="xs" person={people[2]} />
              <span>+1</span>
            </div>
            <button className="icon-btn" onClick={() => setMobilePanel(true)}>
              <Users size={17} />
            </button>
            <button
              className="icon-btn"
              onClick={() => setPanel(!panel)}
              title="Toggle context panel"
            >
              {panel ? <PanelRightClose size={17} /> : <PanelRightOpen size={17} />}
            </button>
            <button className="icon-btn">
              <Search size={17} />
            </button>
            <button className="icon-btn">
              <MoreHorizontal size={18} />
            </button>
          </div>
        </div>
        <div className="message-scroll">
          <div className="day-divider">
            <span>Today, November 29</span>
          </div>
          {list.length === 0 ? (
            <EmptyState
              icon={MessageCircle}
              title="Start the conversation"
              description={`This is the beginning of #${channel}. Say hello to your team.`}
            />
          ) : (
            list.map((m) => <Message key={m.id} m={m} onReact={() => react(m.id)} />)
          )}
          {typing && (
            <div className="typing-row">
              <span className="ai-avatar">✳</span>
              <span>NEXORA AI is thinking</span>
              <i />
              <i />
              <i />
            </div>
          )}
        </div>
        <div className="composer-wrap">
          <div className="composer">
            <div className="composer-tools">
              <button
                title="Attach file"
                onClick={() => toast('File uploads will be connected to the backend.')}
              >
                <Paperclip size={17} />
              </button>
              <button title="Emoji" onClick={() => setText((t) => t + ' 😊')}>
                <Smile size={17} />
              </button>
              <span>Markdown supported</span>
              <span className="composer-hint">
                <kbd>⌘</kbd> + <kbd>↵</kbd> to send
              </span>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder={`Message #${channel} — use @AI to bring it in...`}
              rows={2}
            />
            <div className="composer-bottom">
              <button className="mention-btn" onClick={() => setText((t) => t + '@AI ')}>
                <AtSign size={14} /> Mention AI
              </button>
              <button className="send-btn" onClick={send} disabled={!text.trim()}>
                <Send size={16} />
              </button>
            </div>
          </div>
          <p className="composer-footnote">Be thoughtful. Keep the context close.</p>
        </div>
      </div>
      {panel && (
        <aside className="context-panel">
          <div className="context-tabs">
            <button
              className={tab === 'members' ? 'selected' : ''}
              onClick={() => setTab('members')}
            >
              Members <span>4</span>
            </button>
            <button className={tab === 'ai' ? 'selected' : ''} onClick={() => setTab('ai')}>
              AI context
            </button>
          </div>
          {tab === 'members' ? (
            <>
              <div className="panel-section">
                <div className="panel-section-title">ONLINE — 3</div>
                {people
                  .filter((p) => p.online)
                  .map((p) => (
                    <div className="panel-member" key={p.id}>
                      <Avatar person={p} size="sm" />
                      <div>
                        <b>{p.name}</b>
                        <small>{p.role}</small>
                      </div>
                      <i />
                    </div>
                  ))}
              </div>
              <div className="panel-section">
                <div className="panel-section-title">OFFLINE — 1</div>
                {people
                  .filter((p) => !p.online)
                  .map((p) => (
                    <div className="panel-member offline" key={p.id}>
                      <Avatar person={p} size="sm" />
                      <div>
                        <b>{p.name}</b>
                        <small>{p.role}</small>
                      </div>
                    </div>
                  ))}
              </div>
              <button className="panel-invite" onClick={() => toast.success('Invite link copied')}>
                <Plus size={15} /> Invite collaborators
              </button>
            </>
          ) : (
            <div className="ai-context-panel">
              <span className="ai-large">✳</span>
              <h3>AI, in context.</h3>
              <p>
                NEXORA AI can use this channel’s conversation to make its responses more relevant.
              </p>
              <div className="context-setting">
                <div>
                  <b>Conversation context</b>
                  <small>Use messages in this channel</small>
                </div>
                <input type="checkbox" defaultChecked />
              </div>
              <div className="context-setting">
                <div>
                  <b>Team knowledge</b>
                  <small>Include shared workspace context</small>
                </div>
                <input type="checkbox" defaultChecked />
              </div>
              <div className="capability-list">
                <b>AI can help with</b>
                <span>✦ Explain concepts</span>
                <span>✦ Summarize discussions</span>
                <span>✦ Brainstorm ideas</span>
                <span>✦ Review code</span>
              </div>
              <button
                className="panel-invite"
                onClick={() => toast.success('Conversation context cleared')}
              >
                Clear conversation context
              </button>
            </div>
          )}
        </aside>
      )}
      {mobilePanel && (
        <div className="mobile-drawer-backdrop" onClick={() => setMobilePanel(false)}>
          <aside className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <button className="drawer-close" onClick={() => setMobilePanel(false)}>
              <X />
            </button>
            <div className="panel-section-title">WORKSPACE MEMBERS</div>
            {people.map((p) => (
              <div className="panel-member" key={p.id}>
                <Avatar person={p} />
                <div>
                  <b>{p.name}</b>
                  <small>{p.role}</small>
                </div>
              </div>
            ))}
          </aside>
        </div>
      )}
    </div>
  );
}
function Message({ m, onReact }) {
  const [menu, setMenu] = useState(false);
  return (
    <motion.div {...fade} className={`message-row ${m.ai ? 'message-ai' : ''}`}>
      <Avatar size="md" person={{ initials: m.initials, color: m.color }} />
      <div className="message-content">
        <div className="message-meta">
          <b>{m.user}</b>
          {m.ai && <span className="ai-label">✳ ASSISTANT</span>}
          <time>{m.time}</time>
          <button className="message-more" onClick={() => setMenu(!menu)}>
            <MoreHorizontal size={16} />
          </button>
          {menu && (
            <div className="message-menu">
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(m.text);
                  toast.success('Copied');
                }}
              >
                <Copy size={14} /> Copy text
              </button>
              <button onClick={() => toast('More message actions coming soon')}>
                <MessageCircle size={14} /> Reply in thread
              </button>
            </div>
          )}
        </div>
        <div className="message-text">
          <ReactMarkdown
            components={{
              code({ inline, children, className, ...props }) {
                const match = /language-(\w+)/.exec(className || '');
                return !inline && match ? (
                  <SyntaxHighlighter style={oneDark} language={match[1]} PreTag="div" {...props}>
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                ) : (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              },
            }}
          >
            {m.text}
          </ReactMarkdown>
        </div>
        {m.reactions?.length > 0 && (
          <div className="reactions">
            {m.reactions.map((r, i) => (
              <button key={i} onClick={onReact}>
                {r}
              </button>
            ))}
            <button onClick={onReact}>＋</button>
          </div>
        )}
        <div className="message-hover-actions">
          <button onClick={onReact}>
            <Smile size={14} />
          </button>
          <button onClick={() => toast('Reply threads are ready for backend integration')}>
            <MessageCircle size={14} />
          </button>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(m.text);
              toast.success('Copied');
            }}
          >
            <Copy size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
function AIChat() {
  const [history, setHistory] = useState([
    { id: 1, title: 'Understanding WebSockets', time: 'Today' },
    { id: 2, title: 'React state patterns', time: 'Yesterday' },
    { id: 3, title: 'Project launch checklist', time: 'Yesterday' },
  ]);
  const [active, setActive] = useState(0);
  const [items, setItems] = useState([]);
  const [value, setValue] = useState('');
  const [thinking, setThinking] = useState(false);
  async function send(q = value) {
    if (!q.trim()) return;
    setItems((old) => [...old, { id: Date.now(), role: 'user', text: q }]);
    setValue('');
    setThinking(true);
    const answer = await aiService.reply(q);
    setItems((old) => [...old, { id: Date.now() + 1, role: 'ai', text: answer }]);
    setThinking(false);
  }
  return (
    <div className="ai-page">
      <aside className="ai-history">
        <div className="ai-history-head">
          <span className="eyebrow">YOUR THINKING SPACE</span>
          <button
            onClick={() => {
              setItems([]);
              setActive(0);
            }}
          >
            <Plus size={16} /> New chat
          </button>
        </div>
        <div className="ai-history-list">
          <span className="side-label">RECENT</span>
          {history.map((h, i) => (
            <button
              key={h.id}
              className={active === h.id ? 'active' : ''}
              onClick={() => {
                setActive(h.id);
                setItems([]);
              }}
            >
              <MessageCircle size={15} />
              {h.title}
            </button>
          ))}
        </div>
        <div className="ai-history-bottom">
          <span>✳</span>
          <p>
            <b>NEXORA AI</b>
            <small>Here to help you think it through.</small>
          </p>
        </div>
      </aside>
      <div className="ai-conversation">
        {items.length === 0 ? (
          <div className="ai-welcome">
            <span className="ai-welcome-icon">✳</span>
            <span className="eyebrow">YOUR THOUGHT PARTNER</span>
            <h1>
              What are we
              <br />
              <em>thinking about?</em>
            </h1>
            <p>
              Ask a question, explore an idea or work through a problem. Your context stays close.
            </p>
            <div className="prompt-grid">
              {[
                'Explain a programming concept',
                'Review my code',
                'Debug an error',
                'Summarize team discussions',
                'Help me plan a project',
              ].map((p, i) => (
                <button key={p} onClick={() => send(p)}>
                  <span>{['⌘', '{ }', '⌁', '≡', '✳'][i]}</span>
                  {p}
                  <ArrowUpRight size={14} />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="ai-thread">
            {items.map((m) => (
              <div className={`ai-thread-message ${m.role}`} key={m.id}>
                {m.role === 'ai' && <span className="ai-avatar">✳</span>}
                <div>
                  <span className="thread-label">{m.role === 'ai' ? 'NEXORA AI' : 'YOU'}</span>
                  <div className="message-text">
                    <ReactMarkdown>{m.text}</ReactMarkdown>
                  </div>
                  {m.role === 'ai' && (
                    <div className="ai-thread-actions">
                      <button
                        onClick={() => {
                          navigator.clipboard?.writeText(m.text);
                          toast.success('Copied');
                        }}
                      >
                        <Copy size={14} /> Copy
                      </button>
                      <button onClick={() => send('Can you expand on that?')}>
                        <RefreshCw size={14} /> Regenerate
                      </button>
                      <button onClick={() => toast.success('Thanks for the feedback')}>
                        <ThumbsUp size={14} />
                      </button>
                      <button onClick={() => toast.success('Feedback received')}>
                        <ThumbsDown size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="typing-row">
                <span className="ai-avatar">✳</span> NEXORA AI is thinking <i />
                <i />
                <i />
              </div>
            )}
          </div>
        )}
        <div className="ai-composer-wrap">
          <div className="ai-composer">
            <textarea
              rows={2}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) send();
              }}
              placeholder="Ask NEXORA anything..."
            />
            <div>
              <button
                onClick={() => toast('File upload will be available with backend integration')}
              >
                <Paperclip size={16} />
              </button>
              <span>AI can make mistakes. Check important details.</span>
              <button
                className="send-btn"
                disabled={!value.trim() || thinking}
                onClick={() => send()}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function Conversations() {
  const [query, setQuery] = useState('');
  const data = [
    {
      name: 'Sarah Chen',
      initials: 'SC',
      color: '#f2c6a8',
      last: 'That sounds good — I’ll share a first pass.',
      time: '10:42 AM',
      unread: 2,
    },
    {
      name: 'Product crew',
      initials: 'PC',
      color: '#c8d7ed',
      last: 'Alex: Updated the project timeline.',
      time: 'Yesterday',
      unread: 0,
    },
    {
      name: 'Jordan Lee',
      initials: 'JL',
      color: '#d7e7a1',
      last: 'Sent an attachment',
      time: 'Mon',
      unread: 1,
    },
  ];
  return (
    <>
      <PageHeader
        eyebrow="YOUR INBOX"
        title="Conversations"
        description="The one-to-ones and small groups that keep work moving."
        action={
          <Button
            variant="dark"
            onClick={() => toast('New conversation flow will be connected soon')}
          >
            <Plus size={16} /> New message
          </Button>
        }
      />
      <div className="conversation-list-page">
        <div className="list-search">
          <Search size={16} />
          <input
            placeholder="Search conversations"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        {data
          .filter((d) => d.name.toLowerCase().includes(query.toLowerCase()))
          .map((d, i) => (
            <Link to={`/workspace/studio?channel=general`} className="dm-row" key={d.name}>
              <Avatar person={{ ...d, online: i !== 2 }} />
              <div>
                <b>{d.name}</b>
                <p>{d.last}</p>
              </div>
              <time>{d.time}</time>
              {d.unread > 0 && <i>{d.unread}</i>}
            </Link>
          ))}
      </div>
    </>
  );
}
function CreateWorkspace() {
  const { workspaces, setWorkspaces, setActiveWorkspace } = useApp();
  const [form, setForm] = useState({ name: '', description: '', visibility: 'Private' });
  const nav = useNavigate();
  function create(e) {
    e.preventDefault();
    const w = {
      id:
        form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString().slice(-4),
      name: form.name,
      description: form.description,
      icon: '✳',
      members: 1,
      channels: ['general', 'random'],
    };
    setWorkspaces([...workspaces, w]);
    setActiveWorkspace(w.id);
    toast.success('Workspace created');
    nav(`/workspace/${w.id}`);
  }
  return (
    <>
      <PageHeader
        eyebrow="MAKE A PLACE FOR IT"
        title="Create a workspace"
        description="Give your next big idea a home."
      />
      <form className="settings-card create-form" onSubmit={create}>
        <label>
          Workspace name
          <input
            required
            placeholder="e.g. Studio North"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </label>
        <label>
          Description <span className="optional">OPTIONAL</span>
          <textarea
            rows="3"
            placeholder="What will your team work on?"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </label>
        <label>
          Workspace icon
          <div className="icon-choice">
            <button type="button" className="chosen">
              ✳
            </button>
            <button type="button">◈</button>
            <button type="button">✦</button>
            <button type="button">◎</button>
            <button type="button">⌘</button>
          </div>
        </label>
        <label>
          Visibility
          <select
            value={form.visibility}
            onChange={(e) => setForm({ ...form, visibility: e.target.value })}
          >
            <option>Private</option>
            <option>Anyone with invite link</option>
          </select>
        </label>
        <div className="form-actions">
          <Button to="/dashboard" variant="ghost">
            Cancel
          </Button>
          <button className="btn btn-dark">
            Create workspace <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </>
  );
}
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
function Notifications() {
  const { notifications, setNotifications } = useApp();
  return (
    <>
      <PageHeader
        eyebrow="STAY IN THE LOOP"
        title="Notifications"
        description="The updates that matter, all in one place."
        action={
          <Button
            variant="ghost"
            onClick={() => setNotifications((n) => n.map((x) => ({ ...x, read: true })))}
          >
            <Check size={16} /> Mark all as read
          </Button>
        }
      />
      <div className="notifications-list">
        {notifications.map((n) => (
          <div className={`notification-row ${n.read ? 'read' : ''}`} key={n.id}>
            <span className="notification-icon">
              <Bell size={17} />
            </span>
            <div>
              <b>{n.title}</b>
              <p>{n.detail}</p>
            </div>
            {!n.read && <i />}
            <button
              className="icon-btn"
              onClick={() =>
                setNotifications((old) =>
                  old.map((x) => (x.id === n.id ? { ...x, read: !x.read } : x)),
                )
              }
            >
              {n.read ? 'Mark unread' : 'Mark read'}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
function ProfileSettings() {
  const { user, setUser } = useApp();
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState('');
  return (
    <>
      <PageHeader
        eyebrow="YOUR IDENTITY"
        title="Profile"
        description="A little about the person behind the messages."
      />
      <div className="settings-card profile-card">
        <div className="profile-avatar">
          <span>
            {name
              .split(' ')
              .map((x) => x[0])
              .join('')
              .slice(0, 2) || 'U'}
          </span>
          <button onClick={() => toast('Profile photo upload will be connected later')}>
            Change photo
          </button>
        </div>
        <label>
          Full name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Email address
          <input value={user?.email || ''} disabled />
        </label>
        <label>
          Bio
          <textarea
            rows="3"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="A sentence about what you do..."
          />
        </label>
        <div className="form-actions">
          <button
            className="btn btn-dark"
            onClick={() => {
              const u = { ...user, name };
              setUser(u);
              localStorage.setItem('nexora-user', JSON.stringify(u));
              toast.success('Profile updated');
            }}
          >
            Save changes <Check size={16} />
          </button>
        </div>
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
