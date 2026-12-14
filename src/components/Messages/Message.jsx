import { useState } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, MessageCircle, MoreHorizontal, Smile } from 'lucide-react';
import toast from 'react-hot-toast';
// import { fade } from '../../utils/animations';
import './Messages.css';
import { Avatar } from '../UI';


export function Message({ m, onReact }) {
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