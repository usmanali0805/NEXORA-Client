import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ArrowRight, Check, Eye, EyeOff, Lock, Mail, UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useApp } from '../../context/AppContext';
import { authService } from '../../services/mockServices';
import { Logo, Button, PageHeader } from '../../components/UI';
// import { fade } from '../../utils/animations';
// import './Auth.css';
import { Link } from 'react-router-dom';


export default function AuthPage({ mode }) {
  const nav = useNavigate();
  const { setUser } = useApp();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const register = mode === 'register';
  const forgot = mode === 'forgot';
  const reset = mode === 'reset';
  async function submit(e) {
    e.preventDefault();
    if (register && pw !== confirm) {
      toast.error('Passwords do not match.');
      return;
    }
    if ((register || reset) && pw.length < 6) {
      toast.error('Use at least 6 characters for your password.');
      return;
    }
    setLoading(true);
    try {
      if (mode === 'login' || register) {
        const u = register
          ? await authService.register(name, email, pw)
          : await authService.login(email, pw);
        setUser(u);
        toast.success(register ? 'Account created' : 'Welcome back');
        nav('/dashboard');
      } else {
        await new Promise((r) => setTimeout(r, 600));
        setDone(true);
        toast.success('Request completed');
      }
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <motion.div {...fade} className="auth-form-wrap">
      <Link to="/" className="auth-mobile-logo">
        <Logo />
      </Link>
      <div className="auth-form-heading">
        <span className="eyebrow">
          {register
            ? 'YOUR NEXT CHAPTER STARTS HERE'
            : forgot
              ? 'ACCOUNT RECOVERY'
              : reset
                ? 'SECURE YOUR ACCOUNT'
                : 'WELCOME BACK'}
        </span>
        <h1>
          {register
            ? 'Create your space.'
            : forgot
              ? 'Reset your password.'
              : reset
                ? 'Choose a new password.'
                : 'Good to see you.'}
        </h1>
        <p>
          {register
            ? 'Bring your people and ideas together.'
            : forgot
              ? 'We’ll send you a link to get back into your account.'
              : reset
                ? 'Make it strong, memorable and yours.'
                : 'Pick up where your team left off.'}
        </p>
      </div>
      {done ? (
        <div className="success-panel">
          <span>
            <Check />
          </span>
          <h3>{forgot ? 'Check your inbox' : 'Password updated'}</h3>
          <p>
            {forgot
              ? 'If an account exists for this email, a reset link is on its way.'
              : 'Your password has been changed successfully.'}
          </p>
          <Button to="/login" variant="dark">
            Back to login <ArrowRight size={16} />
          </Button>
        </div>
      ) : (
        <form className="auth-form" onSubmit={submit}>
          {register && (
            <label>
              Full name
              <div className="field">
                <UserIcon />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                />
              </div>
            </label>
          )}
          <label>
            Email address
            <div className="field">
              <Mail size={17} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
              />
            </div>
          </label>
          {!forgot && (
            <label>
              {reset ? 'New password' : 'Password'}
              <div className="field">
                <Lock size={17} />
                <input
                  type={show ? 'text' : 'password'}
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  placeholder="At least 6 characters"
                  required
                  minLength={6}
                />
                <button type="button" onClick={() => setShow(!show)}>
                  {show ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>
          )}
          {register && (
            <label>
              Confirm password
              <div className="field">
                <Lock size={17} />
                <input
                  type={show ? 'text' : 'password'}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Enter password again"
                  required
                />
              </div>
            </label>
          )}
          {mode === 'login' && (
            <div className="form-options">
              <label className="check-label">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />{' '}
                Remember me
              </label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>
          )}
          {register && (
            <label className="check-label terms">
              <input type="checkbox" required /> I agree to the{' '}
              <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.
            </label>
          )}
          <button className="btn btn-dark auth-submit" disabled={loading}>
            {loading
              ? 'Please wait…'
              : register
                ? 'Create account'
                : forgot
                  ? 'Send reset link'
                  : reset
                    ? 'Save new password'
                    : 'Log in'}{' '}
            <ArrowRight size={16} />
          </button>
          {mode === 'login' && (
            <>
              <div className="auth-divider">
                <span /> or continue with <span />
              </div>
              <button
                type="button"
                className="google-btn"
                onClick={() =>
                  toast('Google sign-in will be connected with the backend.', { icon: 'ℹ️' })
                }
              >
                <b>G</b> Continue with Google
              </button>
            </>
          )}
        </form>
      )}
      <div className="auth-switch">
        {register
          ? 'Already have an account?'
          : mode === 'login'
            ? "Don't have an account?"
            : 'Remembered your password?'}{' '}
        <Link to={register || mode !== 'login' ? '/login' : '/register'}>
          {register || mode !== 'login' ? 'Log in' : 'Create account'}
        </Link>
      </div>
    </motion.div>
  );
}