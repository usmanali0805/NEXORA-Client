import { useState } from 'react';
// import './JoinWorkSpace.css';
import { ArrowRight, Check } from 'lucide-react';
import { Button, PageHeader } from '../../components/UI';
import toast from 'react-hot-toast';


export function JoinWorkspace() {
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