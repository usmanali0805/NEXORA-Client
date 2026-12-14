import { useState } from 'react';
import toast from 'react-hot-toast';
// import './ProfileSettings.css';
import { Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageHeader } from '../../components/UI';

export function ProfileSettings() {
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