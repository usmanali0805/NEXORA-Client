import { useState } from 'react';
import toast from 'react-hot-toast';
import './AIChat.css';
import { Link } from 'react-router-dom';
import { Avatar, Button, PageHeader } from '../../components/UI';
export function Conversations() {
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