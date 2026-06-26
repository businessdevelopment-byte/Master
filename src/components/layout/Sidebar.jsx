import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Plus,
  TrendingDown,
  Settings,
  BookOpen,
  LogOut as LogOutIcon,
  X,
  User,
  Users,
  Users as UsersIcon,
  CheckCircle,
  Camera,
  Search,
  CheckSquare,
  ClipboardList,
  Coins,
  Image,
  MessageCircle,
  UserCheck,
  Send,
  Workflow,
  ChevronDown,
  ChevronUp,
  Megaphone,
  Database,
  ShieldCheck,
  RefreshCw,
  Scissors,
  RotateCcw,
  Type,
  Mic,
  PlaySquare,
  CreditCard,
  History,
  ListChecks,
  ArrowRightLeft,
  BarChart2,
  Calendar,
  Target,
  Zap,
  ClipboardCheck,
  KeyRound,
  Video,
  UserX,
  UserMinus,
  BookPlus,
  BadgeDollarSign,
  AlarmClockCheck,
  Phone,
  DollarSign,
  Clock,
  Book
} from 'lucide-react';

import { useAuthStore } from '../../store/authStore';

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const [isPMSOpen, setIsPMSOpen] = useState(false);
  const [isPoliticalOpen, setIsPoliticalOpen] = useState(false);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [isMISOpen, setIsMISOpen] = useState(false);
  const [isVSnapOpen, setIsVSnapOpen] = useState(false);
  const [isHROpen, setIsHROpen] = useState(false);

  // Sync open states with current path
  useEffect(() => {
    if (location.pathname.includes('order-received') ||
        location.pathname.includes('assign-member') ||
        location.pathname.includes('re-confirmation') ||
        location.pathname.includes('photographer-') ||
        location.pathname.includes('final-photographer') ||
        location.pathname.includes('briefing') ||
        location.pathname.includes('make-token') ||
        location.pathname.includes('story-briefing') ||
        location.pathname.includes('moodboard') ||
        location.pathname.includes('client-briefing')) {
      setIsOrderOpen(true);
    }
    if (location.pathname.includes('/pms/')) setIsPMSOpen(true);
    if (location.pathname.includes('/political/')) setIsPoliticalOpen(true);
    if (location.pathname.startsWith('/mis/')) setIsMISOpen(true);
    if (location.pathname.startsWith('/vsnap/')) setIsVSnapOpen(true);
    if (location.pathname.startsWith('/hr/')) setIsHROpen(true);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const menuConfig = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    {
      label: 'Order To Payment',
      icon: CreditCard,
      isNested: true,
      state: [isOrderOpen, setIsOrderOpen],
      subItems: [
        { path: '/order-received', icon: FileText, label: 'Order Received' },
        { path: '/assign-member', icon: UsersIcon, label: 'Assign Member' },
        { path: '/re-confirmation', icon: CheckCircle, label: 'Re-Confirmation' },
        { path: '/photographer-allotment', icon: Camera, label: 'Photographer Allotment' },
        { path: '/photographer-search', icon: Search, label: 'Photographer Search' },
        { path: '/final-photographer', icon: CheckSquare, label: 'Final Photographer' },
        { path: '/photographer-briefing', icon: ClipboardList, label: 'Photographer Briefing' },
        { path: '/make-token', icon: Coins, label: 'Make Token' },
        { path: '/story-briefing', icon: BookOpen, label: 'Story Briefing' },
        { path: '/moodboard-creation', icon: Image, label: 'Moodboard Creation' },
        { path: '/moodboard-delivery-to-client', icon: Send, label: 'Moodboard Delivery' },
        { path: '/client-briefing-before-shoot', icon: MessageCircle, label: 'Client Briefing' },
        { path: '/photographer-briefing-before-shoot', icon: UserCheck, label: 'Photographer Briefing' },
      ]
    },
    {
      label: 'PMS Flow',
      icon: Workflow,
      isNested: true,
      state: [isPMSOpen, setIsPMSOpen],
      subItems: [
        { path: '/pms/sales-team', icon: Users, label: 'Sales Team' },
        { path: '/pms/reporting-check', icon: ClipboardList, label: 'Reporting Check' },
        { path: '/pms/during-shoot', icon: Camera, label: 'During Shoot' },
        { path: '/pms/after-shoot', icon: CheckSquare, label: 'After Shoot' },
        { path: '/pms/data-collection', icon: Database, label: 'Data Collection' },
        { path: '/pms/data-quality', icon: ShieldCheck, label: 'Data Quality' },
        { path: '/pms/reshoot', icon: RefreshCw, label: 'Reshoot' },
        { path: '/pms/editing', icon: Scissors, label: 'Editing' },
        { path: '/pms/editing-qc', icon: CheckCircle, label: 'Editing QC' },
        { path: '/pms/re-edit', icon: RotateCcw, label: 'Re-Edit' },
        { path: '/pms/re-edit-qc', icon: CheckCircle, label: 'Re-Edit QC' },
        { path: '/pms/watermark', icon: Type, label: 'Watermark' },
        { path: '/pms/payment', icon: Coins, label: 'Payment' },
        { path: '/pms/delivery', icon: Send, label: 'Delivery' },
      ]
    },
    {
      label: 'Political',
      icon: Megaphone,
      isNested: true,
      state: [isPoliticalOpen, setIsPoliticalOpen],
      subItems: [
        { path: '/political/job-cards', icon: FileText, label: 'Job Cards' },
        { path: '/political/details', icon: User, label: 'Political Details' },
        { path: '/political/script-writing', icon: FileText, label: 'Script Writing' },
        { path: '/political/script-approval', icon: CheckCircle, label: 'Script Approval' },
        { path: '/political/send-script', icon: Send, label: 'Send Script' },
        { path: '/political/shooting', icon: Camera, label: 'Shooting' },
        { path: '/political/voiceover', icon: Mic, label: 'VoiceOver' },
        { path: '/political/editing', icon: Scissors, label: 'Editing' },
        { path: '/political/editing-qc', icon: CheckCircle, label: 'Editing QC' },
        { path: '/political/re-edit', icon: RotateCcw, label: 'Re-Edit' },
        { path: '/political/re-edit-qc', icon: CheckCircle, label: 'Re-QC' },
        { path: '/political/video-check', icon: PlaySquare, label: 'Get Video' },
        { path: '/political/delivery-posting', icon: Send, label: 'Delivery' },
        { path: '/political/document-post', icon: FileText, label: 'Document' },
      ]
    },
    {
      label: 'MIS',
      icon: BarChart2,
      isNested: true,
      publicAccess: true,
      state: [isMISOpen, setIsMISOpen],
      subItems: [
        { path: '/mis/dashboard', icon: Database, label: 'Dashboard' },
        { path: '/mis/history', icon: History, label: 'History Commitment' },
      ]
    },
    {
      label: 'vSnap',
      icon: ListChecks,
      isNested: true,
      publicAccess: true,
      state: [isVSnapOpen, setIsVSnapOpen],
      subItems: [
        { path: '/vsnap/dashboard', icon: Database, label: 'Dashboard' },
        { path: '/vsnap/quick-task', icon: Zap, label: 'Quick Task Checklist' },
        { path: '/vsnap/assign-task', icon: ClipboardCheck, label: 'Assign Task' },
        { path: '/vsnap/delegation', icon: ArrowRightLeft, label: 'Delegation' },
        { path: '/vsnap/checklist', icon: CheckCircle, label: 'Checklist' },
        { path: '/vsnap/calendar', icon: Calendar, label: 'Calendar' },
        { path: '/vsnap/license', icon: KeyRound, label: 'License' },
        { path: '/vsnap/training-video', icon: Video, label: 'Training Video' },
      ]
    },
    {
      label: 'HR',
      icon: UsersIcon,
      isNested: true,
      publicAccess: true,
      state: [isHROpen, setIsHROpen],
      subItems: [
        { path: '/hr/dashboard', icon: Database, label: 'Dashboard' },
        { path: '/hr/indent', icon: FileText, label: 'Indent' },
        { path: '/hr/find-enquiry', icon: Search, label: 'Find Enquiry' },
        { path: '/hr/call-tracker', icon: Phone, label: 'Call Tracker' },
        { path: '/hr/after-joining', icon: UserCheck, label: 'After Joining Work' },
        { path: '/hr/leaving', icon: UserX, label: 'Leaving' },
        { path: '/hr/after-leaving', icon: UserMinus, label: 'After Leaving Work' },
        { path: '/hr/employee', icon: Users, label: 'Employee' },
      ]
    },
    { path: '/settings', icon: Settings, label: 'Settings', adminOnly: true },
  ];

  const userRole = user?.role?.toLowerCase();
  const isAdminUser = userRole === 'admin' || userRole === 'superadmin';

  const filteredMenuItems = menuConfig
    .map(item => {
      // Admin-only items (like Settings)
      if (item.adminOnly && !isAdminUser) return false;

      const isDashboardPath = location.pathname === '/dashboard' || location.pathname === '/';

      // Hide Dashboard and Settings from sidebar when inside a system (they are in Header)
      if (item.path === '/dashboard' || item.path === '/settings') {
        return isDashboardPath ? item : false;
      }

      // For nested system categories
      if (item.isNested) {
        // Dynamically determine if this category is the 'Active' one based on sub-items
        const isActiveSystem = item.subItems.some(sub => {
          // Exact match or sub-path match
          return location.pathname === sub.path || location.pathname.startsWith(sub.path + '/');
        });

        if (!isActiveSystem) return false;

        // Force the active system to be open and visible
        if (isAdminUser) return { ...item, isOpen: true };
        if (item.publicAccess) return { ...item, isOpen: true };

        const accessibleSubItems = item.subItems.filter(sub => {
          const pageId = sub.path.startsWith('/') ? sub.path.substring(1) : sub.path;
          return user?.accessPages?.includes(pageId);
        });

        if (accessibleSubItems.length > 0) {
          return { ...item, subItems: accessibleSubItems, isOpen: true };
        }
        return false;
      }

      return item;
    })
    .filter(Boolean);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-gray-900/30 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-56 bg-white border-r border-sky-200 z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="p-6 border-b border-sky-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-sky-600 rounded-lg flex items-center justify-center">
                <Users size={20} className="text-white" />
              </div>
              <span className="text-xl font-bold text-sky-600 tracking-tight">OrderToPayment</span>
            </div>
            <button onClick={onClose} className="lg:hidden p-2 hover:bg-sky-100 rounded-lg">
              <X size={20} className="text-sky-600" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 scrollbar-hide">
            {filteredMenuItems.map((item, idx) => (
              <React.Fragment key={idx}>
                {item.isNested ? (
                  <div className="space-y-1">
                    <button
                      onClick={() => item.state[1](!item.state[0])}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group hover:bg-sky-100 hover:text-sky-600 border-l-4 border-transparent`}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon size={20} className="group-hover:scale-110 transition-transform" />
                        <span className="font-medium text-base">{item.label}</span>
                      </div>
                      { (item.isOpen || item.state[0]) ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>

                    { (item.isOpen || item.state[0]) && (
                      <div className="pl-6 space-y-1 animate-in slide-in-from-top-2 duration-200">
                        {item.subItems.map((sub) => (
                          <NavLink
                            key={sub.path}
                            to={sub.path}
                            onClick={onClose}
                            className={({ isActive }) => `
                              flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200
                              ${isActive
                                ? 'bg-sky-100 text-sky-600 font-bold'
                                : 'text-gray-600 hover:bg-sky-50 hover:text-sky-600'}
                            `}
                          >
                            {sub.icon && <sub.icon size={16} className="flex-shrink-0 opacity-70" />}
                            <span className="text-sm">{sub.label}</span>
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) => `
                      flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group
                      ${isActive
                        ? 'bg-sky-100 text-sky-600 border-l-4 border-sky-600'
                        : 'text-gray-700 hover:bg-sky-50 hover:text-sky-600 border-l-4 border-transparent'}
                    `}
                  >
                    <item.icon size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="font-medium text-base">{item.label}</span>
                  </NavLink>
                )}
              </React.Fragment>
            ))}
          </nav>

        </div>
      </aside>
    </>
  );
};

export default Sidebar;
