import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { people, seedWorkspaces, seedMessages } from '../data/mockData';
const C = createContext(null);
export const useApp = () => useContext(C);
export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('nexora-user'));
    } catch {
      return null;
    }
  });
  const [workspaces, setWorkspaces] = useState(
    () => JSON.parse(localStorage.getItem('nexora-workspaces') || 'null') || seedWorkspaces,
  );
  const [activeWorkspace, setActiveWorkspace] = useState('studio');
  const [messages, setMessages] = useState(
    () => JSON.parse(localStorage.getItem('nexora-messages') || 'null') || seedMessages,
  );
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Sarah mentioned you', detail: 'In #product · 10 minutes ago', read: false },
    { id: 2, title: 'Workspace invitation', detail: 'You were invited to Launch Lab', read: false },
    { id: 3, title: 'AI finished a response', detail: 'In #general · 38 minutes ago', read: true },
  ]);
  useEffect(
    () => localStorage.setItem('nexora-workspaces', JSON.stringify(workspaces)),
    [workspaces],
  );
  useEffect(() => localStorage.setItem('nexora-messages', JSON.stringify(messages)), [messages]);
  const value = useMemo(
    () => ({
      user,
      setUser,
      workspaces,
      setWorkspaces,
      activeWorkspace,
      setActiveWorkspace,
      messages,
      setMessages,
      people,
      notifications,
      setNotifications,
    }),
    [user, workspaces, activeWorkspace, messages, notifications],
  );
  return <C.Provider value={value}>{children}</C.Provider>;
}
