import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Logo, Button, Avatar, SectionTitle } from '../../components/UI';
import { ArrowRight, ArrowUpRight, FileText, Code2, Image, Hash, MessageCircle, Users, Settings } from 'lucide-react';
import './LandingPage.css';
import { Link } from 'react-router-dom';


export function Landing() {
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