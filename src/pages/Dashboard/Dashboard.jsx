import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CreditCard,
  Workflow,
  Megaphone,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  User,
  ArrowRight,
  LayoutDashboard,
  LayoutGrid,
  Calendar,
  ChevronDown,
  BarChart2,
  ListChecks,
  Users2
} from 'lucide-react';

const SYSTEMS = {
  OTP: 'Order To Payment',
  PMS: 'PMS Flow',
  INF: 'Political',
  MIS: 'MIS',
  VSNAP: 'vSnap',
  HR: 'HR'
};

const STAGE_DATA = {
  OTP: [
    { name: 'Order Received', planned: 120, complete: 110, pending: 10, overdue: 2, time: '2h', person: 'Amit Sharma' },
    { name: 'Assign Member', planned: 110, complete: 105, pending: 5, overdue: 1, time: '4h', person: 'Priya Rai' },
    { name: 'Re-Confirmation', planned: 105, complete: 90, pending: 15, overdue: 4, time: '12h', person: 'Rahul Verma' },
    { name: 'Photographer Allotment', planned: 90, complete: 85, pending: 5, overdue: 1, time: '6h', person: 'Suresh Kumar' },
    { name: 'Photographer Search', planned: 85, complete: 80, pending: 5, overdue: 2, time: '3h', person: 'Anjali Gupta' },
    { name: 'Final Photographer', planned: 80, complete: 70, pending: 10, overdue: 3, time: '24h', person: 'Vikram Singh' },
    { name: 'Photographer Briefing', planned: 70, complete: 65, pending: 5, overdue: 1, time: '8h', person: 'Neha Singh' },
    { name: 'Make Token', planned: 65, complete: 60, pending: 5, overdue: 1, time: '2h', person: 'Ravi Kumar' },
    { name: 'Story Briefing', planned: 60, complete: 55, pending: 5, overdue: 1, time: '1h', person: 'Pooja Jha' },
    { name: 'Moodboard Creation', planned: 55, complete: 50, pending: 5, overdue: 2, time: '4h', person: 'Sameer Sen' },
    { name: 'Moodboard Delivery', planned: 50, complete: 45, pending: 5, overdue: 1, time: '1h', person: 'Aditi Rao' },
    { name: 'Client Briefing', planned: 45, complete: 40, pending: 5, overdue: 1, time: '2h', person: 'Karan Mehra' },
    { name: 'Photographer Briefing (Shoot)', planned: 40, complete: 35, pending: 5, overdue: 1, time: '1h', person: 'Sonia Gandhi' },
  ],
  PMS: [
    { name: 'Sales Team', planned: 150, complete: 140, pending: 10, overdue: 3, time: '5h', person: 'Deepak Jha' },
    { name: 'Reporting Check', planned: 140, complete: 130, pending: 10, overdue: 2, time: '1h', person: 'Sneha Kapur' },
    { name: 'During Shoot', planned: 130, complete: 120, pending: 10, overdue: 4, time: '4h', person: 'Vikrant Massey' },
    { name: 'After Shoot', planned: 120, complete: 110, pending: 10, overdue: 2, time: '2h', person: 'Kiara Advani' },
    { name: 'Data Collection', planned: 110, complete: 100, pending: 10, overdue: 5, time: '48h', person: 'Shah Rukh' },
    { name: 'Data Quality', planned: 100, complete: 95, pending: 5, overdue: 2, time: '4h', person: 'Salman Khan' },
    { name: 'Reshoot', planned: 20, complete: 15, pending: 5, overdue: 3, time: '72h', person: 'Aamir Khan' },
    { name: 'Editing', planned: 95, complete: 80, pending: 15, overdue: 6, time: '24h', person: 'Rajkumar Hirani' },
    { name: 'Editing QC', planned: 80, complete: 75, pending: 5, overdue: 2, time: '6h', person: 'Karan Johar' },
    { name: 'Re-Edit', planned: 15, complete: 10, pending: 5, overdue: 2, time: '12h', person: 'Zoya Akhtar' },
    { name: 'Re-Edit QC', planned: 10, complete: 8, pending: 2, overdue: 1, time: '2h', person: 'Farhan Akhtar' },
    { name: 'Watermark', planned: 75, complete: 70, pending: 5, overdue: 2, time: '1h', person: 'Ranveer Singh' },
    { name: 'Payment', planned: 70, complete: 60, pending: 10, overdue: 4, time: '24h', person: 'Deepika P.' },
    { name: 'Delivery', planned: 60, complete: 58, pending: 2, overdue: 1, time: '1h', person: 'Alia Bhatt' },
  ],
  INF: [
    { name: 'Job Cards', planned: 80, complete: 75, pending: 5, overdue: 2, time: '2h', person: 'Siddharth Roy' },
    { name: 'Influencer Details', planned: 75, complete: 70, pending: 5, overdue: 1, time: '12h', person: 'Megha Kapoor' },
    { name: 'Script Writing', planned: 70, complete: 60, pending: 10, overdue: 3, time: '24h', person: 'Ishan Kishan' },
    { name: 'Script Approval', planned: 60, complete: 55, pending: 5, overdue: 1, time: '6h', person: 'Virat Kohli' },
    { name: 'Send Script', planned: 55, complete: 50, pending: 5, overdue: 1, time: '1h', person: 'M.S. Dhoni' },
    { name: 'Shooting', planned: 50, complete: 40, pending: 10, overdue: 5, time: '48h', person: 'Hardik Pandya' },
    { name: 'VoiceOver', planned: 40, complete: 35, pending: 5, overdue: 2, time: '4h', person: 'Sunil Chhetri' },
    { name: 'Editing', planned: 35, complete: 30, pending: 5, overdue: 2, time: '24h', person: 'P.V. Sindhu' },
    { name: 'Editing QC', planned: 30, complete: 28, pending: 2, overdue: 1, time: '2h', person: 'Neeraj Chopra' },
    { name: 'Re-Edit', planned: 10, complete: 5, pending: 5, overdue: 3, time: '12h', person: 'Sania Mirza' },
    { name: 'Re-QC', planned: 5, complete: 4, pending: 1, overdue: 1, time: '1h', person: 'Mary Kom' },
    { name: 'Get Video', planned: 28, complete: 25, pending: 3, overdue: 1, time: '2h', person: 'Sachin T.' },
    { name: 'Delivery', planned: 25, complete: 24, pending: 1, overdue: 1, time: '1h', person: 'Rahul Dravid' },
    { name: 'Document', planned: 24, complete: 20, pending: 4, overdue: 2, time: '4h', person: 'Sourav Ganguly' },
  ],
  MIS: [
    { name: 'Dashboard Overview',    planned: 60, complete: 58, pending: 2, overdue: 0, time: '1h',  person: 'Amit Sharma' },
    { name: 'History Commitment',    planned: 55, complete: 50, pending: 5, overdue: 2, time: '2h',  person: 'Priya Rai' },
    { name: 'Performance Report',    planned: 50, complete: 44, pending: 6, overdue: 3, time: '4h',  person: 'Rahul Verma' },
    { name: 'Sales Report',          planned: 45, complete: 40, pending: 5, overdue: 1, time: '3h',  person: 'Suresh Kumar' },
    { name: 'Operational Report',    planned: 40, complete: 36, pending: 4, overdue: 2, time: '2h',  person: 'Anjali Gupta' },
    { name: 'Financial Summary',     planned: 35, complete: 30, pending: 5, overdue: 2, time: '6h',  person: 'Neha Singh' },
  ],
  VSNAP: [
    { name: 'Quick Task',    planned: 90, complete: 85, pending: 5, overdue: 1, time: '30m', person: 'Vikram Singh' },
    { name: 'Assign Task',   planned: 80, complete: 72, pending: 8, overdue: 2, time: '1h',  person: 'Ravi Kumar' },
    { name: 'Delegation',    planned: 70, complete: 60, pending: 10, overdue: 3, time: '2h',  person: 'Pooja Jha' },
    { name: 'Checklist',     planned: 120, complete: 110, pending: 10, overdue: 4, time: '4h',  person: 'Sameer Sen' },
    { name: 'Calendar',      planned: 50, complete: 48, pending: 2, overdue: 0, time: '1h',  person: 'Aditi Rao' },
    { name: 'License',       planned: 30, complete: 28, pending: 2, overdue: 1, time: '2h',  person: 'Karan Mehra' },
    { name: 'Training Video', planned: 25, complete: 20, pending: 5, overdue: 2, time: '3h',  person: 'Sonia Singh' },
  ],
  HR: [
    { name: 'Employee Management', planned: 100, complete: 95, pending: 5,  overdue: 1, time: '3h',  person: 'Deepak Jha' },
    { name: 'Indent',              planned: 40,  complete: 35, pending: 5,  overdue: 2, time: '2h',  person: 'Sneha Kapur' },
    { name: 'Find Enquiry',        planned: 60,  complete: 55, pending: 5,  overdue: 1, time: '1h',  person: 'Vikrant Roy' },
    { name: 'Call Tracker',        planned: 80,  complete: 70, pending: 10, overdue: 4, time: '4h',  person: 'Megha Kapoor' },
    { name: 'After Joining Work',  planned: 35,  complete: 30, pending: 5,  overdue: 2, time: '6h',  person: 'Ishan Sharma' },
    { name: 'Leaving',             planned: 20,  complete: 18, pending: 2,  overdue: 1, time: '2h',  person: 'Virat Kohli' },
    { name: 'After Leaving Work',  planned: 18,  complete: 15, pending: 3,  overdue: 1, time: '3h',  person: 'Rahul Dravid' },
    { name: 'Leave Management',    planned: 90,  complete: 82, pending: 8,  overdue: 3, time: '2h',  person: 'Sachin T.' },
    { name: 'Attendance',          planned: 110, complete: 105, pending: 5, overdue: 1, time: '1h',  person: 'Sourav Ganguly' },
    { name: 'Attendance Daily',    planned: 110, complete: 108, pending: 2, overdue: 0, time: '30m', person: 'M.S. Dhoni' },
    { name: 'Payroll',             planned: 70,  complete: 65, pending: 5,  overdue: 2, time: '8h',  person: 'Hardik Pandya' },
    { name: 'MIS Report',          planned: 30,  complete: 28, pending: 2,  overdue: 1, time: '4h',  person: 'P.V. Sindhu' },
  ],
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeSystem, setActiveSystem] = useState('OTP');
  const [timeFilter, setTimeFilter] = useState('Overall');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const handleResetFilters = () => {
    setTimeFilter('Overall');
    setFromDate('');
    setToDate('');
    setActiveSystem('OTP');
  };

  const dynamicData = useMemo(() => {
    const baseData = STAGE_DATA[activeSystem];

    // Simulate data changes based on filters (Fixed multiple filter logic)
    let multiplier = 1;
    if (timeFilter === 'Today') multiplier *= 0.15;
    else if (timeFilter === 'Weekly') multiplier *= 0.45;
    else if (timeFilter === 'Monthly') multiplier *= 0.85;

    // Further adjust if specific dates are picked (Additive effect)
    if (fromDate) multiplier *= 0.8;
    if (toDate) multiplier *= 0.8;

    return baseData.map(stage => ({
      ...stage,
      planned: Math.round(stage.planned * multiplier),
      complete: Math.round(stage.complete * multiplier),
      pending: Math.round(stage.pending * multiplier),
      overdue: Math.round(stage.overdue * multiplier)
    }));
  }, [activeSystem, timeFilter, fromDate, toDate]);

  const stats = useMemo(() => {
    return {
      totalPlanned: dynamicData.reduce((acc, curr) => acc + curr.planned, 0),
      totalComplete: dynamicData.reduce((acc, curr) => acc + curr.complete, 0),
      totalPending: dynamicData.reduce((acc, curr) => acc + curr.pending, 0),
      totalOverdue: dynamicData.reduce((acc, curr) => acc + curr.overdue, 0),
    };
  }, [dynamicData]);

  const cards = [
    {
      id: 'OTP',
      title: 'Order To Payment',
      icon: CreditCard,
      count: '450+',
      trend: '+12%',
      path: '/order-received'
    },
    {
      id: 'PMS',
      title: 'PMS Flow',
      icon: Workflow,
      count: '320+',
      trend: '+8%',
      path: '/pms/sales-team'
    },
    {
      id: 'INF',
      title: 'Political',
      icon: Megaphone,
      count: '180+',
      trend: '+15%',
      path: '/political/job-cards'
    }
  ];

  const externalCards = [
    {
      title: 'MIS',
      icon: BarChart2,
      count: '240+',
      trend: '+10%',
      path: '/mis/dashboard',
    },
    {
      title: 'vSnap',
      icon: ListChecks,
      count: '180+',
      trend: '+6%',
      path: '/vsnap/dashboard',
    },
    {
      title: 'HR',
      icon: Users2,
      count: '15+',
      trend: '+12%',
      path: '/hr/dashboard',
    },
  ];

  return (
    <div className="flex flex-col min-h-full bg-gray-50 p-4 md:p-6 space-y-6 pb-20 overflow-y-auto">

      {/* Global Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Total Task</span>
          <span className="text-2xl font-bold text-gray-900">{stats.totalPlanned}</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col">
          <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider mb-1">Total Complete</span>
          <span className="text-2xl font-bold text-emerald-600">{stats.totalComplete}</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col">
          <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider mb-1">Total Pending</span>
          <span className="text-2xl font-bold text-amber-600">{stats.totalPending}</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col">
          <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider mb-1">Total Overdue</span>
          <span className="text-2xl font-bold text-rose-600">{stats.totalOverdue}</span>
        </div>
      </div>

      {/* All Module Cards - Single Row */}
      <div className="flex gap-6">
      <div className="grid grid-cols-3 gap-6 flex-[3]">
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => setActiveSystem(card.id)}
            className={`bg-white rounded-xl p-6 border transition-all cursor-pointer group hover:shadow-md ${
              activeSystem === card.id ? 'border-sky-500 ring-2 ring-sky-500/10 shadow-sm' : 'border-gray-200'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-sky-50 text-sky-600 rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                <card.icon size={24} />
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                <TrendingUp size={12} /> {card.trend}
              </div>
            </div>

            <div className="flex justify-between items-end">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{card.title}</p>
                <h3 className="text-3xl font-bold text-gray-900">{card.count}</h3>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(card.path);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-600 text-white text-xs font-bold rounded-lg hover:bg-sky-700 transition-colors shadow-sm active:scale-95"
              >
                Enter System <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MIS, vSnap & HR Entry Cards */}
      <div className="grid grid-cols-3 gap-6 flex-[3]">
        {externalCards.map((card) => (
          <div
            key={card.title}
            onClick={() => navigate(card.path)}
            className="bg-white rounded-xl p-6 border border-gray-200 transition-all cursor-pointer group hover:shadow-md"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-sky-50 text-sky-600 rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                <card.icon size={24} />
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                <TrendingUp size={12} /> {card.trend}
              </div>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{card.title}</p>
                <h3 className="text-3xl font-bold text-gray-900">{card.count}</h3>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); navigate(card.path); }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-600 text-white text-xs font-bold rounded-lg hover:bg-sky-700 transition-colors shadow-sm active:scale-95"
              >
                Enter System <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
      </div>

      {/* Unified Metrics Header & Stats */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col min-h-0">
        <div className="px-6 py-4 border-b border-gray-200 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-white shadow-sm">
              <LayoutGrid size={22} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 leading-tight">Operational Metrics</h2>
              <p className="text-xs text-gray-500">Real-time status across all system stages</p>
            </div>
          </div>

          {/* Filters Integrated */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative min-w-[140px]">
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all cursor-pointer"
              >
                <option value="Overall">Overall</option>
                <option value="Today">Today</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
              <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase">From</span>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-gray-700 focus:outline-none cursor-pointer"
                />
              </div>
              <div className="w-px h-4 bg-gray-200 mx-1" />
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase">To</span>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-gray-700 focus:outline-none cursor-pointer"
                />
              </div>
            </div>

            <button
              onClick={handleResetFilters}
              className="px-4 py-2 bg-rose-50 text-rose-600 text-xs font-bold rounded-xl border border-rose-100 hover:bg-rose-100 transition-colors shadow-sm active:scale-95 whitespace-nowrap"
            >
              Reset Filters
            </button>
          </div>

          <div className="flex items-center bg-gray-100 p-1 rounded-xl flex-wrap gap-0.5">
            {[
              { id: 'OTP',   label: 'Order' },
              { id: 'PMS',   label: 'PMS' },
              { id: 'INF',   label: 'Influencer' },
              { id: 'MIS',   label: 'MIS' },
              { id: 'VSNAP', label: 'vSnap' },
              { id: 'HR',    label: 'HR' },
            ].map((sys) => (
              <button
                key={sys.id}
                onClick={() => setActiveSystem(sys.id)}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  activeSystem === sys.id
                    ? 'bg-white text-sky-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {sys.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table Content - Desktop View */}
        <div className="hidden md:block overflow-x-auto flex-1 custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-200">
                <th className="px-6 py-3 text-sm font-semibold text-gray-900">Stage Name</th>
                <th className="px-6 py-3 text-sm font-semibold text-gray-900">Planned</th>
                <th className="px-6 py-3 text-sm font-semibold text-gray-900">Complete</th>
                <th className="px-6 py-3 text-sm font-semibold text-gray-900">Pending</th>
                <th className="px-6 py-3 text-sm font-semibold text-rose-600">Overdue</th>
                <th className="px-6 py-3 text-sm font-semibold text-gray-900">Delays</th>
                <th className="px-6 py-3 text-sm font-semibold text-gray-900">Responsible</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {dynamicData.map((stage, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-400">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="text-sm font-semibold text-gray-900">{stage.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{stage.planned}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-emerald-600">{stage.complete}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      stage.pending > 10 ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                    }`}>
                      {stage.pending}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-rose-600">{stage.overdue}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{stage.time}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 border border-gray-200">
                        {stage.person.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-gray-700">{stage.person}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View - Card Layout */}
        <div className="md:hidden divide-y divide-gray-100">
          {dynamicData.map((stage, idx) => (
            <div key={idx} className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-gray-400">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="text-sm font-bold text-gray-900">{stage.name}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                  <Clock size={12} /> {stage.time}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                <div className="flex flex-col bg-gray-50 p-2 rounded-lg border border-gray-100">
                  <span className="text-[9px] font-bold text-gray-400 uppercase">Planned</span>
                  <span className="text-sm font-bold text-gray-900">{stage.planned}</span>
                </div>
                <div className="flex flex-col bg-emerald-50 p-2 rounded-lg border border-emerald-100">
                  <span className="text-[9px] font-bold text-emerald-500 uppercase">Done</span>
                  <span className="text-sm font-bold text-emerald-600">{stage.complete}</span>
                </div>
                <div className="flex flex-col bg-amber-50 p-2 rounded-lg border border-amber-100">
                  <span className="text-[9px] font-bold text-amber-500 uppercase">Wait</span>
                  <span className="text-sm font-bold text-amber-600">{stage.pending}</span>
                </div>
                <div className="flex flex-col bg-rose-50 p-2 rounded-lg border border-rose-100">
                  <span className="text-[9px] font-bold text-rose-500 uppercase">Late</span>
                  <span className="text-sm font-bold text-rose-600">{stage.overdue}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-sky-50 flex items-center justify-center text-[10px] font-bold text-sky-600 border border-sky-100">
                    {stage.person.charAt(0)}
                  </div>
                  <span className="text-xs font-semibold text-gray-700">{stage.person}</span>
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Responsible</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
