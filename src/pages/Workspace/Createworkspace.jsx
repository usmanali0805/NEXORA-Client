import { useState } from 'react';
// import './Createworkspace.css';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, PageHeader } from '../../components/UI';
import { useApp } from '../../context/AppContext';
import toast from 'react-hot-toast';


export default function CreateWorkspace() {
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