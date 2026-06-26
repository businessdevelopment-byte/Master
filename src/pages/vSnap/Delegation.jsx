import React, { useState } from "react";
import { ArrowRightLeft, Plus, Search, Trash2, Check, X } from "lucide-react";
import { DELEGATIONS, STAFF, DEPARTMENTS } from "../../data/vSnapDummyData";

const STATUS_CFG = {
  PENDING:        { label: "Pending",        cls: "text-amber-700 bg-amber-50 border-amber-200" },
  PLANNED:        { label: "Planned",        cls: "text-blue-700 bg-blue-50 border-blue-200" },
  VERIFY_PENDING: { label: "Verify Pending", cls: "text-purple-700 bg-purple-50 border-purple-200" },
  DONE:           { label: "Done",           cls: "text-emerald-700 bg-emerald-50 border-emerald-200" },
};

const FREQ_OPTS = ["ONE_TIME", "CRITICAL", "URGENT", "MONTHLY", "WEEKLY"];

function fmt(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" });
}
function initials(name) {
  return name.split(/[\s.]+/).slice(0, 2).map(s => s[0]?.toUpperCase() ?? "").join("") || "?";
}

const EMPTY_FORM = {
  taskCode: "", departmentId: 0, givenBy: "Admin",
  assignedUserId: 0, description: "",
  taskStartDate: new Date().toISOString().slice(0, 10),
  frequency: "ONE_TIME",
};

export default function VSnapDelegation() {
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [delegations, setDelegations] = useState(DELEGATIONS);
  const [nextId, setNextId] = useState(DELEGATIONS.length + 1);

  const statusCounts = {
    PENDING:        delegations.filter(d => d.status === "PENDING").length,
    PLANNED:        delegations.filter(d => d.status === "PLANNED").length,
    VERIFY_PENDING: delegations.filter(d => d.status === "VERIFY_PENDING").length,
    DONE:           delegations.filter(d => d.status === "DONE").length,
  };

  const filtered = delegations.filter(d => {
    if (statusFilter && d.status !== statusFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!(d.taskCode.toLowerCase().includes(q) ||
            d.description.toLowerCase().includes(q) ||
            d.assignedUser.username.toLowerCase().includes(q))) return false;
    }
    return true;
  });

  const handleCreate = () => {
    const user = STAFF.find(s => s.id === Number(form.assignedUserId));
    if (!form.taskCode || !user) return;
    const newDel = {
      id: nextId,
      taskCode: form.taskCode,
      description: form.description,
      assignedUser: { id: user.id, username: user.username },
      givenBy: form.givenBy || "Admin",
      status: "PENDING",
      taskStartDate: form.taskStartDate,
      frequency: form.frequency,
    };
    setDelegations(prev => [newDel, ...prev]);
    setNextId(n => n + 1);
    setShowCreate(false);
    setForm(EMPTY_FORM);
  };

  const handleDelete = (id) => {
    setDelegations(prev => prev.filter(d => d.id !== id));
  };

  const handleDone = (id) => {
    setDelegations(prev => prev.map(d => d.id === id ? { ...d, status: "DONE" } : d));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-50 rounded-xl">
              <ArrowRightLeft className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Delegation</h1>
              <p className="text-sm text-gray-500 mt-0.5">Assign and track delegated tasks</p>
            </div>
          </div>
          <button onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm">
            <Plus className="w-4 h-4" /> New Delegation
          </button>
        </div>

        {/* Status count cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {Object.entries(STATUS_CFG).map(([key, cfg]) => (
            <button key={key}
              onClick={() => setStatusFilter(statusFilter === key ? "" : key)}
              className={`p-4 rounded-xl border text-left transition-all ${
                statusFilter === key ? cfg.cls + " ring-2 ring-offset-1" : "bg-white border-gray-100 hover:border-gray-200 shadow-sm"
              }`}
            >
              <p className={`text-3xl font-bold ${statusFilter === key ? cfg.cls.split(" ")[0] : "text-gray-900"}`}>
                {statusCounts[key] || 0}
              </p>
              <p className={`text-xs mt-1 ${statusFilter === key ? cfg.cls.split(" ")[0] : "text-gray-500"}`}>{cfg.label}</p>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4 flex flex-wrap gap-3">
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 flex-1 min-w-[200px]">
            <Search className="h-4 w-4 text-gray-400 flex-shrink-0" />
            <input placeholder="Search delegations…" value={search} onChange={e => setSearch(e.target.value)}
              className="outline-none text-sm text-gray-700 w-full placeholder-gray-400" />
          </div>
          {statusFilter && (
            <button onClick={() => setStatusFilter("")}
              className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <X className="h-3.5 w-3.5" /> Clear Filter
            </button>
          )}
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Task</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Assigned To</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Given By</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Frequency</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-gray-400 text-sm italic">No delegations found</td>
                  </tr>
                ) : filtered.map(del => {
                  const cfg = STATUS_CFG[del.status] || STATUS_CFG.PENDING;
                  return (
                    <tr key={del.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-800">{del.taskCode}</p>
                        <p className="text-xs text-gray-400 mt-0.5 max-w-xs truncate">{del.description}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-purple-100 flex items-center justify-center text-[10px] font-bold text-purple-700 flex-shrink-0">
                            {initials(del.assignedUser.username)}
                          </div>
                          <span className="text-gray-700">{del.assignedUser.username}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center text-gray-500 text-sm">{del.givenBy}</td>
                      <td className="px-4 py-3 text-center text-gray-500">{fmt(del.taskStartDate)}</td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                          {(del.frequency || "").replace(/_/g, " ")}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cfg.cls}`}>
                          {cfg.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          {del.status !== "DONE" && (
                            <button onClick={() => handleDone(del.id)}
                              className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition-colors" title="Mark Done">
                              <Check className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button onClick={() => handleDelete(del.id)}
                            className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 transition-colors" title="Delete">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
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
              <h2 className="font-bold text-gray-900">New Delegation</h2>
              <button onClick={() => setShowCreate(false)} className="p-1.5 hover:bg-gray-100 rounded-lg">
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Task Code *</label>
                  <input value={form.taskCode} onChange={e => setForm(f => ({ ...f, taskCode: e.target.value }))}
                    placeholder="DL-XXX"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-purple-400" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Frequency</label>
                  <select value={form.frequency} onChange={e => setForm(f => ({ ...f, frequency: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-purple-400 bg-white">
                    {FREQ_OPTS.map(o => <option key={o} value={o}>{o.replace(/_/g, " ")}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Assign To *</label>
                <select value={form.assignedUserId} onChange={e => setForm(f => ({ ...f, assignedUserId: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-purple-400 bg-white">
                  <option value={0}>Select staff member</option>
                  {STAFF.map(s => <option key={s.id} value={s.id}>{s.username}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Start Date</label>
                <input type="date" value={form.taskStartDate} onChange={e => setForm(f => ({ ...f, taskStartDate: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-purple-400" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                <textarea rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Task description…"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-purple-400 resize-none" />
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button onClick={() => setShowCreate(false)}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button onClick={handleCreate}
                className="flex-1 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold transition-colors">
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
