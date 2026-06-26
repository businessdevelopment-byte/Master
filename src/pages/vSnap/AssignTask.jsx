import React, { useState } from "react";
import {
  ClipboardCheck, Building2, User, AlignLeft, Calendar, Clock,
  RefreshCw, Send, Check, X, Zap
} from "lucide-react";
import { STAFF, DEPARTMENTS } from "../../data/vSnapDummyData";

const CHECKLIST_FREQS = [
  { value: "DAILY", label: "Daily" },
  { value: "ALTERNATE_DAY", label: "Alternate Day" },
  { value: "WEEKLY", label: "Weekly" },
  { value: "FORTNIGHTLY", label: "Fortnightly" },
  { value: "MONTHLY", label: "Monthly" },
  { value: "QUARTERLY", label: "Quarterly" },
  { value: "YEARLY", label: "Yearly" },
  { value: "END_OF_1ST_WEEK", label: "End of 1st Week" },
  { value: "END_OF_2ND_WEEK", label: "End of 2nd Week" },
  { value: "END_OF_3RD_WEEK", label: "End of 3rd Week" },
  { value: "END_OF_4TH_WEEK", label: "End of 4th Week" },
  { value: "END_OF_LAST_WEEK", label: "End of Last Week" },
];

const DELEGATION_FREQS = [
  { value: "ONE_TIME", label: "One Time" },
  { value: "CRITICAL", label: "Critical" },
  { value: "URGENT", label: "Urgent" },
];

const CHECKLIST_DEFAULTS = {
  taskName: "", departmentId: "", userId: "", frequency: "DAILY",
  taskStartDate: new Date().toISOString().slice(0, 10),
  description: "", taskCode: "",
};
const DELEGATION_DEFAULTS = {
  taskCode: "", departmentId: "", givenBy: "Admin", assignedUserId: "",
  description: "", taskStartDate: new Date().toISOString().slice(0, 16),
  frequency: "ONE_TIME",
};

export default function VSnapAssignTask() {
  const [mode, setMode] = useState("checklist");
  const [clForm, setClForm] = useState(CHECKLIST_DEFAULTS);
  const [delForm, setDelForm] = useState(DELEGATION_DEFAULTS);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const isDeleg = mode === "delegation";

  const filteredStaff = isDeleg
    ? (delForm.departmentId ? STAFF.filter(s => s.department === DEPARTMENTS.find(d => d.id === Number(delForm.departmentId))?.name) : STAFF)
    : (clForm.departmentId ? STAFF.filter(s => s.department === DEPARTMENTS.find(d => d.id === Number(clForm.departmentId))?.name) : STAFF);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      if (isDeleg) setDelForm(DELEGATION_DEFAULTS);
      else setClForm(CHECKLIST_DEFAULTS);
      setTimeout(() => setSubmitted(false), 3000);
    }, 800);
  };

  const cl = clForm;
  const setCl = (key, val) => setClForm(f => ({ ...f, [key]: val }));
  const del = delForm;
  const setDel = (key, val) => setDelForm(f => ({ ...f, [key]: val }));

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto space-y-5">

        {/* Header */}
        <div className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4">
          <div className="p-3 bg-sky-50 rounded-xl">
            <ClipboardCheck className="w-6 h-6 text-sky-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Assign Task</h1>
            <p className="text-sm text-gray-500 mt-0.5">Assign checklist or delegation tasks to staff</p>
          </div>
        </div>

        {/* Mode toggle */}
        <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl p-1 shadow-sm w-fit">
          <button
            onClick={() => setMode("checklist")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              !isDeleg ? "bg-sky-600 text-white shadow-sm" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <ClipboardCheck className="h-4 w-4" /> Checklist
          </button>
          <button
            onClick={() => setMode("delegation")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              isDeleg ? "bg-sky-600 text-white shadow-sm" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Zap className="h-4 w-4" /> Delegation
          </button>
        </div>

        {/* Success banner */}
        {submitted && (
          <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4">
            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="h-4 w-4 text-emerald-600" />
            </div>
            <div>
              <p className="font-semibold text-emerald-800">Task Assigned Successfully!</p>
              <p className="text-sm text-emerald-600">The task has been sent to the staff member.</p>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
          <h2 className="font-bold text-gray-800 border-b border-gray-100 pb-3">
            {isDeleg ? "Delegation Details" : "Checklist Details"}
          </h2>

          {!isDeleg ? (
            <>
              {/* Checklist form */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <span className="flex items-center gap-1.5"><AlignLeft className="h-3.5 w-3.5 text-sky-500" /> Task Name *</span>
                </label>
                <input required value={cl.taskName} onChange={e => setCl("taskName", e.target.value)}
                  placeholder="Enter task name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 transition-colors" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    <span className="flex items-center gap-1.5"><Building2 className="h-3.5 w-3.5 text-sky-500" /> Department</span>
                  </label>
                  <select value={cl.departmentId} onChange={e => setCl("departmentId", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 bg-white transition-colors">
                    <option value="">All Departments</option>
                    {DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-sky-500" /> Assign To *</span>
                  </label>
                  <select required value={cl.userId} onChange={e => setCl("userId", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 bg-white transition-colors">
                    <option value="">Select staff</option>
                    {filteredStaff.map(s => <option key={s.id} value={s.id}>{s.username}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    <span className="flex items-center gap-1.5"><RefreshCw className="h-3.5 w-3.5 text-sky-500" /> Frequency *</span>
                  </label>
                  <select required value={cl.frequency} onChange={e => setCl("frequency", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 bg-white transition-colors">
                    {CHECKLIST_FREQS.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-sky-500" /> Start Date *</span>
                  </label>
                  <input required type="date" value={cl.taskStartDate} onChange={e => setCl("taskStartDate", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <span className="flex items-center gap-1.5"><AlignLeft className="h-3.5 w-3.5 text-sky-500" /> Description</span>
                </label>
                <textarea rows={3} value={cl.description} onChange={e => setCl("description", e.target.value)}
                  placeholder="Additional instructions or notes…"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 resize-none transition-colors" />
              </div>
            </>
          ) : (
            <>
              {/* Delegation form */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Task Code *</label>
                  <input required value={del.taskCode} onChange={e => setDel("taskCode", e.target.value)}
                    placeholder="DL-XXX"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Given By</label>
                  <input value={del.givenBy} onChange={e => setDel("givenBy", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 transition-colors" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Department</label>
                  <select value={del.departmentId} onChange={e => setDel("departmentId", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 bg-white transition-colors">
                    <option value="">All Departments</option>
                    {DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Assign To *</label>
                  <select required value={del.assignedUserId} onChange={e => setDel("assignedUserId", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 bg-white transition-colors">
                    <option value="">Select staff</option>
                    {filteredStaff.map(s => <option key={s.id} value={s.id}>{s.username}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Frequency</label>
                  <select value={del.frequency} onChange={e => setDel("frequency", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 bg-white transition-colors">
                    {DELEGATION_FREQS.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Start Date/Time *</label>
                  <input required type="datetime-local" value={del.taskStartDate} onChange={e => setDel("taskStartDate", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea rows={3} value={del.description} onChange={e => setDel("description", e.target.value)}
                  placeholder="Task details and instructions…"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400 resize-none transition-colors" />
              </div>
            </>
          )}

          {/* Submit */}
          <button type="submit" disabled={submitting}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors text-sm">
            {submitting ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" /> Assigning…
              </>
            ) : (
              <>
                <Send className="h-4 w-4" /> Assign {isDeleg ? "Delegation" : "Task"}
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
}
