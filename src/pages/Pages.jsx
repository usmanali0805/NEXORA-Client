import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Code2,
  Copy,
  FileText,
  Hash,
  Image,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Paperclip,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  Search,
  Send,
  Smile,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Users,
  X,
  AtSign,
  Lock,
  Mail,
  Eye,
  EyeOff,
  Command,
  Clock3,
  Activity,
  Settings,
  UserPlus,
  Bell,
  LogOut,
  Trash2,
  RefreshCw,
  PanelLeft,
  LayoutGrid,
  UserRound,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import toast from 'react-hot-toast';
import { useApp } from '../context/AppContext';
import { authService, aiService } from '../services/mockServices';
import {
  Logo,
  Button,
  Avatar,
  SectionTitle,
  PageHeader,
  EmptyState,
  IconButton,
} from '../components/UI';
import { activity } from '../data/mockData';
const UserIcon = UserRound;
const fade = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.22 },
};





function SearchPage() {
  return <Conversations />;
}
export {
  Landing,
  AuthPage,
  Dashboard,
  Workspace,
  AIChat,
  Conversations,
  CreateWorkspace,
  JoinWorkspace,
  WorkspaceMembers,
  Notifications,
  ProfileSettings,
  SettingsPage,
  NotFound,
  SearchPage,
};
