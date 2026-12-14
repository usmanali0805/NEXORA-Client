import { useApp } from '../../context/AppContext';
import { Button , PageHeader} from '../UI';
import { Bell, Check } from 'lucide-react';
// import './Notifications.css';


export function Notifications() {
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