import { MoreHorizontal, UserPlus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button, Avatar, PageHeader } from '../../components/UI';
import toast from 'react-hot-toast';
// import './Workspacemembers.css';


export default function WorkspaceMembers() {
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