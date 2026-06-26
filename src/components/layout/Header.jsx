import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, Search, User, Menu, Settings, ChevronRight, LogOut, Users, LayoutDashboard } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const Header = ({ onMenuClick, user, showMenuButton }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuthStore();
  const showLogo = location.pathname === '/dashboard' || location.pathname === '/' || location.pathname === '/settings';

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const getPageTitle = (pathname) => {
    const paths = {
      '/order-received': 'Order Received',
      '/assign-member': 'Assign Member',
      '/re-confirmation': 'Re-Confirmation',
      '/photographer-allotment': 'Photographer Allotment',
      '/photographer-search': 'Photographer Search',
      '/final-photographer': 'Final Photographer',
      '/photographer-briefing': 'Photographer Briefing',
      '/make-token': 'Make Token',
      '/story-briefing': 'Story Briefing',
      '/moodboard-creation': 'Moodboard Creation',
      '/moodboard-delivery-to-client': 'Moodboard Delivery',
      '/client-briefing-before-shoot': 'Client Briefing',
      '/photographer-briefing-before-shoot': 'Photographer Briefing',
      '/pms/sales-team': 'PMS: Sales Team',
      '/pms/reporting-check': 'PMS: Reporting Check',
      '/pms/during-shoot': 'PMS: During Shoot',
      '/pms/after-shoot': 'PMS: After Shoot',
      '/pms/data-collection': 'PMS: Data Collection',
      '/pms/data-quality': 'PMS: Data Quality',
      '/pms/reshoot': 'PMS: Reshoot',
      '/pms/editing': 'PMS: Editing',
      '/pms/editing-qc': 'PMS: Editing QC',
      '/pms/re-edit': 'PMS: Re-Edit',
      '/pms/re-edit-qc': 'PMS: Re-Edit QC',
      '/pms/watermark': 'PMS: Watermark',
      '/pms/payment': 'PMS: Payment',
      '/pms/delivery': 'PMS: Delivery',
      '/political/job-cards': 'Political: Job Cards',
      '/political/details': 'Political: Details',
      '/political/script-writing': 'Political: Script Writing',
      '/political/script-approval': 'Political: Script Approval',
      '/political/send-script': 'Political: Send Script',
      '/political/shooting': 'Political: Shooting',
      '/political/voiceover': 'Political: VoiceOver',
      '/political/editing': 'Political: Editing',
      '/political/editing-qc': 'Political: Editing QC',
      '/political/re-edit': 'Political: Re-Edit',
      '/political/re-edit-qc': 'Political: Re-QC',
      '/political/video-check': 'Political: Get Video',
      '/political/delivery-posting': 'Political: Delivery',
      '/political/document-post': 'Political: Document',
      '/mis/dashboard': 'MIS: Dashboard',
      '/mis/history': 'MIS: History Commitment',
      '/mis/kpi-kra': 'MIS: KPI / KRA',
      '/mis/today-tasks': 'MIS: Today\'s Tasks',
      '/mis/pending-tasks': 'MIS: Pending Tasks',
      '/vsnap/dashboard': 'vSnap: Dashboard',
      '/vsnap/quick-task': 'vSnap: Quick Task Checklist',
      '/vsnap/assign-task': 'vSnap: Assign Task',
      '/vsnap/delegation': 'vSnap: Delegation',
      '/vsnap/checklist': 'vSnap: Checklist',
      '/vsnap/calendar': 'vSnap: Calendar',
      '/vsnap/license': 'vSnap: License',
      '/vsnap/training-video': 'vSnap: Training Video',
      '/vsnap/settings': 'vSnap: Settings',
      '/settings': 'Settings',
      '/dashboard': 'Dashboard'
    };
    return paths[pathname] || 'OrderToPayment';
  };

  const pageTitle = getPageTitle(location.pathname);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-sky-200 shadow-sm">
      <div className="flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">

        {/* Left Section */}
        <div className="flex items-center gap-4 flex-1">
          {showMenuButton && (
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 text-sky-600 hover:bg-sky-100 rounded-lg transition-colors"
            >
              <Menu size={24} />
            </button>
          )}

          {showLogo ? (
            <div className="flex items-center gap-3 animate-in slide-in-from-left-4 duration-500">
               <div className="w-9 h-9 bg-sky-600 rounded-lg flex items-center justify-center shadow-sm">
                 <Users size={22} className="text-white" />
               </div>
               <span className="text-xl font-bold text-sky-600">OrderToPayment</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-2 py-1 bg-sky-50 rounded-lg border border-sky-100">
               <span className="text-[10px] font-bold text-sky-600 uppercase tracking-wider px-1">V-SNAP</span>
               <ChevronRight size={14} className="text-sky-300" />
               <span className="text-sm font-semibold text-slate-800 whitespace-nowrap">{pageTitle}</span>
            </div>
          )}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 sm:gap-6">
          <div className="flex items-center gap-1">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-xl transition-all"
              title="Dashboard"
            >
              <LayoutDashboard size={20} />
            </button>
            <button
              onClick={() => navigate('/settings')}
              className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-xl transition-all"
              title="Settings"
            >
              <Settings size={20} />
            </button>
            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>

          <div className="h-8 w-px bg-slate-200 mx-1 hidden sm:block"></div>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-2 group cursor-pointer">
            <div className="hidden md:block text-right">
              <p className="text-sm font-semibold text-slate-900 group-hover:text-sky-600 transition-colors">
                {user?.name || 'Admin User'}
              </p>
              <p className="text-[10px] uppercase font-bold text-sky-600">
                {['admin', 'superadmin', 'ADMIN'].includes(user?.role) ? 'ADMINISTRATOR' : user?.role?.toLowerCase() === 'hod' ? 'HOD' : 'STAFF'}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center group-hover:bg-sky-100 transition-all border border-transparent group-hover:border-sky-200">
              <User size={22} className="text-sky-600" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
