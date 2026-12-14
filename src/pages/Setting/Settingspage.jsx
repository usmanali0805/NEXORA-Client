import { useState } from 'react';
// import './SettingsPage.css';
import { Check, LogOut } from 'lucide-react';
import { Button, PageHeader } from '../../components/UI';
import { authService } from '../../services/mockServices';


export function SettingsPage() {
  const [theme, setTheme] = useState('Light');
  const [checks, setChecks] = useState([true, true, false]);
  return (
    <>
      <PageHeader
        eyebrow="MAKE IT YOURS"
        title="Settings"
        description="Tune your NEXORA experience to the way you work."
      />
      <div className="settings-layout">
        <aside className="settings-nav">
          <a className="selected" href="#appearance">
            Appearance
          </a>
          <a href="#notifications">Notifications</a>
          <a href="#privacy">Privacy</a>
          <a href="#ai-preferences">AI preferences</a>
          <a href="#account">Account</a>
        </aside>
        <div className="settings-sections">
          <section className="settings-card" id="appearance">
            <span className="eyebrow">APPEARANCE</span>
            <h3>A comfortable workspace.</h3>
            <p>Choose how NEXORA looks on this device.</p>
            <div className="theme-options">
              {['Light', 'Dark', 'System'].map((t) => (
                <button
                  onClick={() => setTheme(t)}
                  className={theme === t ? 'selected' : ''}
                  key={t}
                >
                  <span className={`theme-preview theme-${t.toLowerCase()}`} />
                  {t}
                  {theme === t && <Check size={14} />}
                </button>
              ))}
            </div>
          </section>
          <section className="settings-card" id="notifications">
            <span className="eyebrow">NOTIFICATIONS</span>
            <h3>Only the useful pings.</h3>
            {['Direct messages', 'Mentions and replies', 'Workspace activity'].map((x, i) => (
              <div className="toggle-row" key={x}>
                <span>{x}</span>
                <input
                  type="checkbox"
                  checked={checks[i]}
                  onChange={() => setChecks((a) => a.map((v, j) => (i === j ? !v : v)))}
                />
              </div>
            ))}
          </section>
          <section className="settings-card" id="ai-preferences">
            <span className="eyebrow">AI PREFERENCES</span>
            <h3>Give AI the right context.</h3>
            <p>These demo preferences will be saved when backend settings are connected.</p>
            <div className="toggle-row">
              <span>Use workspace context by default</span>
              <input type="checkbox" defaultChecked />
            </div>
            <div className="toggle-row">
              <span>Show AI suggestions while typing</span>
              <input type="checkbox" defaultChecked />
            </div>
          </section>
          <section className="settings-card danger-zone" id="account">
            <span className="eyebrow">ACCOUNT</span>
            <h3>Sign out of NEXORA.</h3>
            <p>Your local demo session will be cleared.</p>
            <Button
              variant="danger"
              onClick={() => {
                authService.logout();
                window.location.href = '/';
              }}
            >
              <LogOut size={16} /> Log out
            </Button>
          </section>
        </div>
      </div>
    </>
  );
}