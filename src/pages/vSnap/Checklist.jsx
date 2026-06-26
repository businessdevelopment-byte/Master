import React, { useState } from "react";
import { Search, Filter, CheckCircle2, Clock, AlertTriangle, X, FileCheck } from "lucide-react";
import { CHECKLIST_TASKS } from "../../data/vSnapDummyData";

const today = () => new Date().toISOString().split("T")[0];

function getStatus(item) {
  const t = today();
  if (item.adminDone)   return { label: "Admin Done", cls: "text-blue-700 bg-blue-50 border-blue-200" };
  if (item.leaveStatus) return { label: "Leave",      cls: "text-slate-600 bg-slate-50 border-slate-200" };
  if (item.actualDate)  return { label: "Completed",  cls: "text-emerald-700 bg-emerald-50 border-emerald-200" };
  if (item.taskStartDate < t) return { label: "Overdue", cls: "text-red-700 bg-red-50 border-red-200" };
  return { label: "Pending", cls: "text-amber-700 bg-amber-50 border-amber-300" };
}

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function initials(name) {
  return name.split(/[\s.]+/).slice(0, 2).map(s => s[0]?.toUpperCase() ?? "").join("") || "?";
}

const STATUS_OPTS = [
  { value: "", label: "All Status" },
  { value: "completed", label: "Completed" },
  { value: "pending", label: "Pending" },
  { value: "overdue", label: "Overdue" },
];

export default function VSnapChecklist() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [submitNotes, setSubmitNotes] = useState("");
  const [tasks, setTasks] = useState(CHECKLIST_TASKS);

  const t = today();
  const filtered = tasks.filter(item => {
    const st = getStatus(item).label.toLowerCase();
    if (statusFilter && !st.includes(statusFilter)) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!(item.assignedUser.username.toLowerCase().includes(q) ||
            (item.description || "").toLowerCase().includes(q) ||
            item.taskCode.toLowerCase().includes(q))) return false;
    }
    return true;
  });

  const handleSubmit = () => {
    if (!selectedItem) return;
    setTasks(prev => prev.map(t =>
      t.id === selectedItem.id ? { ...t, actualDate: today() } : t
    ));
    setSelectedItem(null);
    setSubmitNotes("");
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.actualDate && !t.adminDone).length,
    pending: tasks.filter(t => !t.actualDate && !t.adminDone && !t.leaveStatus && t.taskStartDate >= today()).length,
    overdue: tasks.filter(t => !t.actualDate && !t.adminDone && t.taskStartDate < today()).length,
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-xl">
              <FileCheck className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Checklist</h1>
              <p className="text-sm text-gray-500 mt-0.5">Manage and track all checklist tasks</p>
            </div>
          </div>
          <span className="text-sm text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
            {filtered.length} tasks
          </span>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total",     value: stats.total,     icon: FileCheck,    color: "bg-blue-50 text-blue-700 border-blue-100" },
            { label: "Completed", value: stats.completed, icon: CheckCircle2, color: "bg-emerald-50 text-emerald-700 border-emerald-100" },
            { label: "Pending",   value: stats.pending,   icon: Clock,        color: "bg-amber-50 text-amber-700 border-amber-100" },
            { label: "Overdue",   value: stats.overdue,   icon: AlertTriangle, color: "bg-red-50 text-red-700 border-red-100" },
          ].map(c => {
            const Icon = c.icon;
            return (
              <div key={c.label} className={`flex items-center gap-3 p-4 rounded-xl border ${c.color}`}>
                <Icon className="w-5 h-5 flex-shrink-0" />
                <div>
                  <p className="text-2xl font-bold">{c.value}</p>
                  <p className="text-xs opacity-70">{c.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4 flex flex-wrap gap-3">
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 flex-1 min-w-[200px]">
            <Search className="h-4 w-4 text-gray-400 flex-shrink-0" />
            <input
              placeholder="Search tasks, staff…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="outline-none text-sm text-gray-700 w-full placeholder-gray-400"
            />
          </div>
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
              className="outline-none text-sm text-gray-700 bg-transparent">
              {STATUS_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">#</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Task</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Assigned To</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Frequency</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-gray-400 text-sm italic">No tasks found</td>
                  </tr>
                ) : filtered.map((item, idx) => {
                  const status = getStatus(item);
                  const canSubmit = !item.actualDate && !item.adminDone && !item.leaveStatus;
                  return (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-gray-400 text-xs">{idx + 1}</td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-800">{item.taskCode}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{item.description}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-700 flex-shrink-0">
                            {initials(item.assignedUser.username)}
                          </div>
                          <span className="text-gray-700">{item.assignedUser.username}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center text-gray-500">{formatDate(item.taskStartDate)}</td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                          {(item.frequency || "").replace(/_/g, " ")}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${status.cls}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {canSubmit ? (
                          <button
                            onClick={() => setSelectedItem(item)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors"
                          >
                            Submit
                          </button>
                        ) : (
                          <span className="text-xs text-gray-300">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Submit Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">Submit Task</h2>
              <button onClick={() => setSelectedItem(null)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="font-medium text-gray-800">{selectedItem.taskCode}</p>
                <p className="text-sm text-gray-500 mt-0.5">{selectedItem.description}</p>
                <p className="text-xs text-gray-400 mt-2">Assigned to: {selectedItem.assignedUser.username}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Completion Notes</label>
                <textarea
                  rows={3}
                  value={submitNotes}
                  onChange={e => setSubmitNotes(e.target.value)}
                  placeholder="Add any notes about task completion…"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-blue-400 resize-none"
                />
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button onClick={() => setSelectedItem(null)}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button onClick={handleSubmit}
                className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-colors">
                Mark Complete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
