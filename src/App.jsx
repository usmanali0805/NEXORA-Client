import React, { useEffect, useRef } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { PublicLayout, AuthLayout, AppLayout } from './layouts/Layouts';
import {
  Landing,
  // AuthPage,
  // Dashboard,
  // Workspace,
  // AIChat,
  // Conversations,
  // CreateWorkspace,
  // JoinWorkspace,
  // WorkspaceMembers,
  // Notifications,
  // ProfileSettings,
  // SettingsPage,
  // NotFound,
} from './pages/Pages';
import AuthPage from './pages/Auth/Signup';
import Dashboard from './pages/Dashboard/Dashboard';
import Workspace from './pages/Workspace/Workspace';
import AIChat from './pages/Chat/AIChat';
// import Conversations from './pages/Conversations/Conversations';
import CreateWorkspace from './pages/Workspace/CreateWorkspace';
import JoinWorkspace from './pages/Workspace/JoinWorkspace';
import WorkspaceMembers from './pages/Workspace/WorkspaceMembers';
import Notifications from './components/Notifications/Notification';
import ProfileSettings from './pages/Profile/ProfileSettings';
import SettingsPage from './pages/Setting/Settingspage';
import NotFound from './config/NotFound';

import { useApp } from './context/AppContext';
function CustomCursor() {
  const dot = useRef(null),
    glow = useRef(null);
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    const hide = () => root.classList.remove('custom-cursor-active');
    const move = (event) => {
      if (
        !media.matches ||
        (event.pointerType !== 'mouse' && event.pointerType !== 'pen') ||
        (event.target instanceof Element &&
          event.target.closest(
            'input,textarea,select,[contenteditable]:not([contenteditable="false"])',
          ))
      ) {
        hide();
        return;
      }
      const position = `translate3d(${event.clientX}px,${event.clientY}px,0) translate(-50%,-50%)`;
      dot.current.style.transform = position;
      if (!root.classList.contains('custom-cursor-active')) {
        glow.current.style.transition = 'none';
        glow.current.style.transform = position;
        void glow.current.offsetWidth;
        glow.current.style.transition = '';
      } else glow.current.style.transform = position;
      root.classList.add('custom-cursor-active');
    };
    const leave = (event) => {
      if (!event.relatedTarget) hide();
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', leave);
    window.addEventListener('blur', hide);
    media.addEventListener('change', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerout', leave);
      window.removeEventListener('blur', hide);
      media.removeEventListener('change', hide);
      hide();
    };
  }, []);
  return (
    <>
      <div className="custom-cursor-glow" ref={glow} aria-hidden="true" />
      <div className="custom-cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
function Protected({ children }) {
  const { user } = useApp();
  const location = useLocation();
  return user ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}
export default function App() {
  return (
    <>
      <CustomCursor />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/404" element={<NotFound />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route path="/forgot-password" element={<AuthPage mode="forgot" />} />
          <Route path="/reset-password" element={<AuthPage mode="reset" />} />
        </Route>
        <Route
          element={
            <Protected>
              <AppLayout />
            </Protected>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/workspaces/create" element={<CreateWorkspace />} />
          <Route path="/workspaces/join" element={<JoinWorkspace />} />
          <Route path="/workspace/:workspaceId" element={<Workspace />} />
          <Route path="/workspace/:workspaceId/members" element={<WorkspaceMembers />} />
          <Route path="/ai" element={<AIChat />} />
          <Route path="/messages" element={<Conversations />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings/profile" element={<ProfileSettings />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
