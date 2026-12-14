import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, AtSign, Check, MoreHorizontal, Paperclip, PanelRightClose, PanelRightOpen, Search, Send, Smile, Users, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Avatar, Button, EmptyState, Message, PageHeader } from '../../components/UI';
import toast from 'react-hot-toast';
// import './Workspace.css';
import { aiService } from '../../services/mockServices';

export function Workspace() {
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