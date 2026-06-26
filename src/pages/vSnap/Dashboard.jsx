import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import {
  ListChecks, CheckCircle2, Clock, AlertTriangle,
  Search, ArrowRightLeft, ClipboardList,
  TrendingUp, Users, Plus, ChevronLeft, ChevronRight,
  FileBarChart, Filter,
} from "lucide-react";
import {
  STATS, DELEGATION_STATS, MONTHLY_DATA,
  RECENT_TASKS, OVERDUE_TASKS, STAFF_STATS, DELEGATIONS,
} from "../../data/vSnapDummyData";

// ── helpers ──────────────────────────────────────────────────────────────────
const today = new Date();
function fmtDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" });
}
function initials(name) {
  return name.split(/[\s.]+/).slice(0, 2).map(s => s[0]?.toUpperCase() ?? "").join("") || "?";
}
function dateState(iso) {
  const d = new Date(iso); const t = new Date();
  d.setHours(0,0,0,0); t.setHours(0,0,0,0);
  if (d < t) return "overdue";
  if (d > t) return "upcoming";
  return "recent";
}

function checklistStatus(task) {
  if (task.adminDone) return { label: "Admin Done", dot: "bg-blue-600", text: "text-blue-700 bg-blue-50 border-blue-200" };
  if (task.actualDate) return { label: "Completed",  dot: "bg-emerald-600", text: "text-emerald-700 bg-emerald-50 border-emerald-200" };
  if (task.leaveStatus) return { label: "Leave",     dot: "bg-slate-500", text: "text-slate-600 bg-slate-50 border-slate-200" };
  return { label: "Pending",  dot: "bg-amber-500", text: "text-amber-700 bg-amber-50 border-amber-300" };
}

const DEL_STATUS_MAP = {
  PENDING:        { label: "Pending",        dot: "bg-amber-500",   text: "text-amber-700 bg-amber-50 border-amber-300" },
  PLANNED:        { label: "Planned",        dot: "bg-blue-600",    text: "text-blue-700 bg-blue-50 border-blue-200" },
  VERIFY_PENDING: { label: "Verify Pending", dot: "bg-purple-600",  text: "text-purple-700 bg-purple-50 border-purple-200" },
  DONE:           { label: "Done",           dot: "bg-emerald-600", text: "text-emerald-700 bg-emerald-50 border-emerald-200" },
};

// ── SVG Donut ────────────────────────────────────────────────────────────────
const CIRCUM = 100.53;

function DonutChart({ segments, total }) {
  let accumulated = 0;
  return (
    <div className="relative w-36 h-36">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="16" fill="none" stroke="#e5e7eb" strokeWidth="3.5" />
        {segments.map((seg, i) => {
          const pct    = total > 0 ? (seg.value / total) * CIRCUM : 0;
          const offset = -accumulated;
          accumulated += pct;
          return (
            <circle key={i} cx="18" cy="18" r="16" fill="none"
              stroke={seg.color} strokeWidth="3.5"
              strokeDasharray={`${pct} ${CIRCUM}`}
              strokeDashoffset={offset}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-gray-900">{total}</span>
        <span className="text-[10px] text-gray-400 uppercase tracking-wider">Total</span>
      </div>
    </div>
  );
}

function staffStatusBadge(progress) {
  if (progress >= 90) return { label: "Excellent",       cls: "text-emerald-700 bg-emerald-100" };
  if (progress >= 70) return { label: "Good",            cls: "text-blue-700 bg-blue-100" };
  return               { label: "Needs Attention",       cls: "text-amber-700 bg-amber-100" };
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function VSnapDashboard() {
  const navigate = useNavigate();
  const [mode,        setMode]        = useState("checklist");
  const [taskTab,     setTaskTab]     = useState("recent");
  const [repTab,      setRepTab]      = useState("overview");
  const [search,      setSearch]      = useState("");
  const [staffFilter, setStaffFilter] = useState("all");
  const [taskPage,    setTaskPage]    = useState(0);
  const ITEMS_PER_PAGE = 8;

  const isDeleg = mode === "delegation";
  const todayLabel = today.toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  // delegation pending list (recent = upcoming+today, overdue = past)
  const pendingDelegations = DELEGATIONS.filter(d => d.status !== "DONE");

  // ── aggregates ─────────────────────────────────────────────────────────────
  const delegTotal     = Object.values(DELEGATION_STATS).reduce((a, b) => a + b, 0);
  const completionRate = isDeleg
    ? delegTotal > 0 ? Math.round((DELEGATION_STATS.DONE / delegTotal) * 100) : 0
    : STATS.completionRate;

  // ── KPI cards ──────────────────────────────────────────────────────────────
  const kpiCards = isDeleg ? [
    { label: "Total Tasks",    value: delegTotal,                    sub: "all delegations",  icon: ListChecks,   iconBg: "bg-blue-100",    iconColor: "text-blue-700",    badge: "Today",        badgeCls: "text-blue-700 bg-blue-100" },
    { label: "Done",           value: DELEGATION_STATS.DONE,         sub: "completed",        icon: CheckCircle2, iconBg: "bg-emerald-100", iconColor: "text-emerald-700", badge: "On track",     badgeCls: "text-emerald-700 bg-emerald-100" },
    { label: "Active",         value: DELEGATION_STATS.PENDING + DELEGATION_STATS.PLANNED, sub: "in progress", icon: Clock, iconBg: "bg-amber-100", iconColor: "text-amber-700", badge: "In queue",  badgeCls: "text-amber-700 bg-amber-100" },
    { label: "Verify Pending", value: DELEGATION_STATS.VERIFY_PENDING, sub: "awaiting review", icon: AlertTriangle, iconBg: "bg-red-100", iconColor: "text-red-700", badge: "Needs review", badgeCls: "text-red-700 bg-red-100" },
  ] : [
    { label: "Total Checklists", value: STATS.total,     sub: `${completionRate}% complete`, icon: ListChecks,   iconBg: "bg-blue-100",    iconColor: "text-blue-700",    badge: "Today",          badgeCls: "text-blue-700 bg-blue-100" },
    { label: "Completed",        value: STATS.completed, sub: "finished work",               icon: CheckCircle2, iconBg: "bg-emerald-100", iconColor: "text-emerald-700", badge: "On track",       badgeCls: "text-emerald-700 bg-emerald-100" },
    { label: "Pending",          value: STATS.pending,   sub: "to do today",                 icon: Clock,        iconBg: "bg-amber-100",   iconColor: "text-amber-700",   badge: `${STATS.pending} Active`, badgeCls: "text-amber-700 bg-amber-100" },
    { label: "Overdue",          value: STATS.overdue,   sub: "needs attention",             icon: AlertTriangle, iconBg: "bg-red-100",    iconColor: "text-red-700",     badge: "High priority",  badgeCls: "text-red-700 bg-red-100" },
  ];

  // ── task lists ─────────────────────────────────────────────────────────────
  const activeChecklistTasks = taskTab === "overdue" ? OVERDUE_TASKS : RECENT_TASKS;

  const allStaff = useMemo(() => {
    const names = isDeleg
      ? pendingDelegations.map(t => t.assignedUser.username)
      : activeChecklistTasks.map(t => t.assignedUser.username);
    return Array.from(new Set(names)).sort();
  }, [isDeleg, pendingDelegations, activeChecklistTasks]);

  const filteredChecklistTasks = useMemo(() =>
    activeChecklistTasks.filter(t => {
      if (staffFilter !== "all" && t.assignedUser.username !== staffFilter) return false;
      if (search && !`${t.taskCode} ${t.description} ${t.assignedUser.username}`.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    }),
    [activeChecklistTasks, staffFilter, search]
  );

  const filteredDelegTasks = useMemo(() =>
    pendingDelegations.filter(t => {
      const ds = dateState(t.taskStartDate);
      if (taskTab === "overdue" && ds !== "overdue") return false;
      if (taskTab === "recent" && ds === "overdue") return false;
      if (staffFilter !== "all" && t.assignedUser.username !== staffFilter) return false;
      if (search && !`${t.taskCode} ${t.description} ${t.assignedUser.username}`.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    }),
    [pendingDelegations, taskTab, staffFilter, search]
  );

  const displayedTasks = isDeleg ? filteredDelegTasks : filteredChecklistTasks;
  const totalPages     = Math.max(1, Math.ceil(displayedTasks.length / ITEMS_PER_PAGE));
  const pagedTasks     = displayedTasks.slice(taskPage * ITEMS_PER_PAGE, (taskPage + 1) * ITEMS_PER_PAGE);

  // ── donut data ─────────────────────────────────────────────────────────────
  const donutSegments = isDeleg
    ? [
        { value: DELEGATION_STATS.DONE,           color: "#10b981" },
        { value: DELEGATION_STATS.PENDING,         color: "#f59e0b" },
        { value: DELEGATION_STATS.VERIFY_PENDING,  color: "#8b5cf6" },
        { value: DELEGATION_STATS.PLANNED,         color: "#3b82f6" },
      ].filter(s => s.value > 0)
    : [
        { value: STATS.completed, color: "#10b981" },
        { value: STATS.pending,   color: "#f59e0b" },
        { value: STATS.overdue,   color: "#ef4444" },
        { value: STATS.leave,     color: "#94a3b8" },
      ].filter(s => s.value > 0);

  const donutLegend = isDeleg
    ? [
        { label: "Done",           color: "#10b981", value: DELEGATION_STATS.DONE },
        { label: "Pending",        color: "#f59e0b", value: DELEGATION_STATS.PENDING },
        { label: "Verify Pending", color: "#8b5cf6", value: DELEGATION_STATS.VERIFY_PENDING },
        { label: "Planned",        color: "#3b82f6", value: DELEGATION_STATS.PLANNED },
      ]
    : [
        { label: "Completed", color: "#10b981", value: STATS.completed },
        { label: "Pending",   color: "#f59e0b", value: STATS.pending },
        { label: "Overdue",   color: "#ef4444", value: STATS.overdue },
        { label: "Leave",     color: "#94a3b8", value: STATS.leave },
      ];

  // ── staff groups ───────────────────────────────────────────────────────────
  const top = STAFF_STATS.filter(s => s.progress >= 70);
  const mid = STAFF_STATS.filter(s => s.progress >= 40 && s.progress < 70);
  const low = STAFF_STATS.filter(s => s.progress < 40);

  // ── MIS combined ───────────────────────────────────────────────────────────
  const misTotal     = STATS.total + delegTotal;
  const misCompleted = STATS.completed + DELEGATION_STATS.DONE;
  const misPending   = STATS.pending + (DELEGATION_STATS.PENDING + DELEGATION_STATS.PLANNED);
  const misOverdue   = STATS.overdue + DELEGATION_STATS.VERIFY_PENDING;
  const misRate      = misTotal > 0 ? Math.round((misCompleted / misTotal) * 100) : 0;

  return (
    <div className="min-h-full bg-gray-50 -m-6 p-6 space-y-6">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">{todayLabel}</p>
        </div>
        <div className="flex items-center gap-3">
          {/* mode toggle */}
          <div className="flex items-center gap-1 bg-gray-100 border border-gray-200 rounded-lg p-1">
            <button
              onClick={() => { setMode("checklist"); setTaskTab("recent"); setSearch(""); setStaffFilter("all"); setTaskPage(0); }}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                mode === "checklist"
                  ? "bg-white text-blue-700 shadow-sm"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" /> Checklist
            </button>
            <button
              onClick={() => { setMode("delegation"); setTaskTab("recent"); setSearch(""); setStaffFilter("all"); setTaskPage(0); }}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                mode === "delegation"
                  ? "bg-white text-blue-700 shadow-sm"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <ArrowRightLeft className="h-3.5 w-3.5" /> Delegation
            </button>
          </div>
          <button
            onClick={() => navigate(isDeleg ? "/vsnap/delegation" : "/vsnap/checklist")}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-sm hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            {isDeleg ? "View Delegation" : "View Checklist"}
          </button>
        </div>
      </div>

      {/* ── KPI Cards ──────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpiCards.map(card => {
          const Icon = card.icon;
          return (
            <div key={card.label}
              className="bg-white border border-gray-100 p-5 rounded-xl shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-default"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${card.iconBg}`}>
                  <Icon className={`h-5 w-5 ${card.iconColor}`} />
                </div>
                <span className={`text-[10px] font-semibold px-2 py-1 rounded-full tracking-wide ${card.badgeCls}`}>
                  {card.badge}
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-1">{card.label}</p>
              <p className="text-4xl font-bold tabular-nums text-gray-900">{card.value}</p>
              <p className="text-[11px] text-gray-400 mt-2">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* ── Donut + Bar Chart ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Donut */}
        <div className="lg:col-span-2 bg-white border border-gray-100 rounded-xl shadow-sm p-6">
          <h2 className="font-bold text-gray-800 mb-1 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-blue-600" />
            Distribution
          </h2>
          <p className="text-xs text-gray-400 mb-5">Completion rate: <span className="font-semibold text-gray-700">{completionRate}%</span></p>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <DonutChart segments={donutSegments} total={isDeleg ? delegTotal : STATS.total} />
            <div className="space-y-2 flex-1">
              {donutLegend.map(l => (
                <div key={l.label} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: l.color }} />
                    <span className="text-sm text-gray-600">{l.label}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">{l.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="lg:col-span-3 bg-white border border-gray-100 rounded-xl shadow-sm p-6">
          <h2 className="font-bold text-gray-800 mb-1 flex items-center gap-2">
            <FileBarChart className="h-4 w-4 text-blue-600" />
            Monthly Trends
          </h2>
          <p className="text-xs text-gray-400 mb-4">Last 6 months performance</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={MONTHLY_DATA} barGap={4} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={28} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 12 }}
                cursor={{ fill: "#f9fafb" }}
              />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
              <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending"   name="Pending"   fill="#fbbf24" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Task List ──────────────────────────────────────────────────────── */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        {/* toolbar */}
        <div className="px-5 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            {["recent", "overdue"].map(tab => (
              <button key={tab}
                onClick={() => { setTaskTab(tab); setTaskPage(0); }}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${
                  taskTab === tab ? "bg-white text-blue-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab === "recent" ? "Recent" : "Overdue"}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {/* staff filter */}
            <div className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white">
              <Filter className="h-3.5 w-3.5 text-gray-400" />
              <select
                value={staffFilter}
                onChange={e => { setStaffFilter(e.target.value); setTaskPage(0); }}
                className="outline-none text-gray-700 bg-transparent text-sm"
              >
                <option value="all">All Staff</option>
                {allStaff.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            {/* search */}
            <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-1.5 bg-white">
              <Search className="h-3.5 w-3.5 text-gray-400" />
              <input
                placeholder="Search tasks…"
                value={search}
                onChange={e => { setSearch(e.target.value); setTaskPage(0); }}
                className="outline-none text-sm text-gray-700 w-44 placeholder-gray-400"
              />
            </div>
          </div>
        </div>

        {/* table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Task</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Staff</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Frequency</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {pagedTasks.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400 text-sm italic">No tasks found</td>
                </tr>
              ) : pagedTasks.map(task => {
                const st = isDeleg
                  ? DEL_STATUS_MAP[task.status] || DEL_STATUS_MAP.PENDING
                  : checklistStatus(task);
                return (
                  <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-800">{task.taskCode}</p>
                      <p className="text-xs text-gray-400 mt-0.5 max-w-xs truncate">{task.description}</p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-700 flex-shrink-0">
                          {initials(task.assignedUser.username)}
                        </div>
                        <span className="text-gray-700 text-sm">{task.assignedUser.username}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center text-gray-500">{fmtDate(task.taskStartDate)}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                        {(task.frequency || "").replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${st.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                        {st.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* pagination */}
        {totalPages > 1 && (
          <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
            <span>{displayedTasks.length} total • page {taskPage + 1}/{totalPages}</span>
            <div className="flex items-center gap-1">
              <button disabled={taskPage === 0}
                onClick={() => setTaskPage(p => p - 1)}
                className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button disabled={taskPage >= totalPages - 1}
                onClick={() => setTaskPage(p => p + 1)}
                className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Reports ────────────────────────────────────────────────────────── */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        {/* report tabs */}
        <div className="px-5 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            {["overview", "mis", "staff"].map(tab => (
              <button key={tab}
                onClick={() => setRepTab(tab)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${
                  repTab === tab ? "bg-white text-blue-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab === "mis" ? "MIS Report" : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <Users className="h-4 w-4 text-gray-400" />
        </div>

        {/* overview tab */}
        {repTab === "overview" && (
          <div className="p-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Total Tasks", value: STATS.total,     sub: "This month",  color: "bg-blue-50 text-blue-700" },
                { label: "Completed",   value: STATS.completed, sub: "Done",        color: "bg-emerald-50 text-emerald-700" },
                { label: "Pending",     value: STATS.pending,   sub: "In progress", color: "bg-amber-50 text-amber-700" },
                { label: "Overdue",     value: STATS.overdue,   sub: "Past due",    color: "bg-red-50 text-red-700" },
              ].map(card => (
                <div key={card.label} className={`rounded-xl p-5 ${card.color.replace("text-", "border-")} border`}>
                  <p className="text-xs font-medium opacity-70 mb-1">{card.label}</p>
                  <p className={`text-3xl font-bold ${card.color.split(" ")[1]}`}>{card.value}</p>
                  <p className="text-xs opacity-60 mt-1">{card.sub}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Overall Completion</span>
                <span className="text-sm font-bold text-gray-900">{STATS.completionRate}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div className="h-3 rounded-full bg-emerald-500 transition-all" style={{ width: `${STATS.completionRate}%` }} />
              </div>
            </div>
          </div>
        )}

        {/* mis tab */}
        {repTab === "mis" && (
          <div className="p-6">
            <h3 className="font-bold text-gray-800 mb-4">Combined MIS Overview</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {[
                { label: "Total",     value: misTotal,     color: "text-blue-700 bg-blue-50" },
                { label: "Completed", value: misCompleted, color: "text-emerald-700 bg-emerald-50" },
                { label: "Pending",   value: misPending,   color: "text-amber-700 bg-amber-50" },
                { label: "Overdue",   value: misOverdue,   color: "text-red-700 bg-red-50" },
              ].map(c => (
                <div key={c.label} className={`rounded-xl p-4 ${c.color}`}>
                  <p className="text-xs font-medium opacity-70 mb-1">{c.label}</p>
                  <p className="text-3xl font-bold">{c.value}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Combined Completion Rate</span>
              <span className="text-sm font-bold text-gray-900">{misRate}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div className="h-3 rounded-full bg-blue-500 transition-all" style={{ width: `${misRate}%` }} />
            </div>
          </div>
        )}

        {/* staff tab */}
        {repTab === "staff" && (
          <div>
            {[
              { title: "Top Performers", items: top, barColor: "bg-emerald-500" },
              { title: "Average Performers", items: mid, barColor: "bg-blue-500" },
              { title: "Needs Attention", items: low, barColor: "bg-amber-500" },
            ].filter(g => g.items.length > 0).map(group => (
              <div key={group.title} className="border-b border-gray-50 last:border-0">
                <div className="px-5 py-3 bg-gray-50">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{group.title}</p>
                </div>
                <div className="divide-y divide-gray-50">
                  {group.items.map(s => {
                    const badge = staffStatusBadge(s.progress);
                    return (
                      <div key={s.userId} className="px-5 py-3 flex items-center gap-4 hover:bg-gray-50">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700 flex-shrink-0">
                          {initials(s.username)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-gray-800 truncate">{s.username}</span>
                            <div className="flex items-center gap-2 ml-2">
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${badge.cls}`}>{badge.label}</span>
                              <span className="text-xs font-bold text-gray-700">{s.progress}%</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                              <div className={`h-1.5 rounded-full ${group.barColor} transition-all`} style={{ width: `${s.progress}%` }} />
                            </div>
                            <span className="text-[10px] text-gray-400 whitespace-nowrap">{s.completed}/{s.total}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
