import React, { useState } from "react";
import { CheckSquare, Plus, Search, Check, X, Trash2 } from "lucide-react";
import { QUICK_TASKS, STAFF } from "../../data/vSnapDummyData";

const FREQ_OPTS = ["DAILY","ALTERNATE_DAY","WEEKLY","FORTNIGHTLY","MONTHLY","QUARTERLY","YEARLY","ONE_TIME","CRITICAL","URGENT"];
const STATUS_STYLE = {
  PENDING:        "text-amber-700 bg-amber-50 border-amber-200",
  PLANNED:        "text-blue-700 bg-blue-50 border-blue-200",
  VERIFY_PENDING: "text-purple-700 bg-purple-50 border-purple-200",
  DONE:           "text-emerald-700 bg-emerald-50 border-emerald-200",
};

function fmt(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" });
}
function initials(name) {
  return name.split(/[\s.]+/).slice(0, 2).map(s => s[0]?.toUpperCase() ?? "").join("") || "?";
}

const EMPTY_FORM = {
  taskName: "", assignedUserId: 0, frequency: "ONE_TIME",
  taskStartDate: new Date().toISOString().slice(0, 10), description: "",
};

export default function VSnapQuickTask() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [tasks, setTasks] = useState(QUICK_TASKS);
  const [nextId, setNextId] = useState(QUICK_TASKS.length + 1);

  const filtered = tasks.filter(t => {
    if (statusFilter && t.status !== statusFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!(t.taskName.toLowerCase().includes(q) ||
            t.assignedUser.username.toLowerCase().includes(q) ||
            t.taskCode.toLowerCase().includes(q))) return false;
    }
    return true;
  });

  const handleCreate = () => {
    const user = STAFF.find(s => s.id === Number(form.assignedUserId));
    if (!form.taskName || !user) return;
    const newTask = {
      id: nextId,
      taskCode: `QT-${String(nextId).padStart(3, "0")}`,
      taskName: form.taskName,
      assignedUser: { id: user.id, username: user.username },
      status: "PENDING",
      taskStartDate: form.taskStartDate,
      frequency: form.frequency,
      description: form.description,
    };
    setTasks(prev => [newTask, ...prev]);
    setNextId(n => n + 1);
    setShowCreate(false);
    setForm(EMPTY_FORM);
  };

  const handleDone = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: "DONE" } : t));
  };

  const handleDelete = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const counts = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === "PENDING").length,
    done: tasks.filter(t => t.status === "DONE").length,
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-50 rounded-xl">
              <CheckSquare className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Quick Task Checklist</h1>
              <p className="text-sm text-gray-500 mt-0.5">Manage quick one-off tasks</p>
            </div>
          </div>
          <button onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm">
            <Plus className="w-4 h-4" /> New Task
          </button>
        </div>

        {/* Mini stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Total", value: counts.total, cls: "text-gray-900 bg-white border-gray-100" },
            { label: "Pending", value: counts.pending, cls: "text-amber-700 bg-amber-50 border-amber-100" },
            { label: "Done", value: counts.done, cls: "text-emerald-700 bg-emerald-50 border-emerald-100" },
          ].map(c => (
            <div key={c.label} className={`rounded-xl border shadow-sm p-4 text-center ${c.cls}`}>
              <p className="text-3xl font-bold">{c.value}</p>
              <p className="text-xs mt-1 opacity-70">{c.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4 flex flex-wrap gap-3">
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 flex-1 min-w-[200px]">
            <Search className="h-4 w-4 text-gray-400 flex-shrink-0" />
            <input placeholder="Search tasks…" value={search} onChange={e => setSearch(e.target.value)}
              className="outline-none text-sm text-gray-700 w-full placeholder-gray-400" />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none bg-white">
            <option value="">All Status</option>
            {Object.keys(STATUS_STYLE).map(s => (
              <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Task</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Assigned To</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Frequency</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-gray-400 text-sm italic">No tasks found</td>
                  </tr>
                ) : filtered.map(task => (
                  <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-800">{task.taskCode}</p>
                      <p className="text-sm text-gray-700 mt-0.5">{task.taskName}</p>
                      {task.description && <p className="text-xs text-gray-400 mt-0.5 max-w-xs truncate">{task.description}</p>}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center text-[10px] font-bold text-amber-700 flex-shrink-0">
                          {initials(task.assignedUser.username)}
                        </div>
                        <span className="text-gray-700">{task.assignedUser.username}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center text-gray-500">{fmt(task.taskStartDate)}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                        {(task.frequency || "").replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${STATUS_STYLE[task.status]}`}>
                        {task.status.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {task.status !== "DONE" && (
                          <button onClick={() => handleDone(task.id)}
                            className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition-colors" title="Mark Done">
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button onClick={() => handleDelete(task.id)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 transition-colors" title="Delete">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">New Quick Task</h2>
              <button onClick={() => setShowCreate(false)} className="p-1.5 hover:bg-gray-100 rounded-lg">
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Task Name *</label>
                <input value={form.taskName} onChange={e => setForm(f => ({ ...f, taskName: e.target.value }))}
                  placeholder="Enter task name"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Assign To *</label>
                <select value={form.assignedUserId} onChange={e => setForm(f => ({ ...f, assignedUserId: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400 bg-white">
                  <option value={0}>Select staff member</option>
                  {STAFF.map(s => <option key={s.id} value={s.id}>{s.username}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Start Date</label>
                  <input type="date" value={form.taskStartDate} onChange={e => setForm(f => ({ ...f, taskStartDate: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Frequency</label>
                  <select value={form.frequency} onChange={e => setForm(f => ({ ...f, frequency: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400 bg-white">
                    {FREQ_OPTS.map(o => <option key={o} value={o}>{o.replace(/_/g, " ")}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                <textarea rows={2} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Optional details…"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400 resize-none" />
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button onClick={() => setShowCreate(false)}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">
                Cancel
              </button>
              <button onClick={handleCreate}
                className="flex-1 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-sm font-semibold">
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
