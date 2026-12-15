import { useState } from 'react';
import { ArrowUpRight, Copy, RefreshCw, Send, ThumbsDown, ThumbsUp ,Paperclip } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import toast from 'react-hot-toast';
import { aiService } from '../../services/mockServices';
// import './AIChat.css';

export default function AIChat() {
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