import React, { useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, CheckCircle2, Clock, ArrowRightLeft, ListChecks, X } from "lucide-react";
import { CHECKLIST_TASKS, DELEGATIONS } from "../../data/vSnapDummyData";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

function pad(n) { return String(n).padStart(2, "0"); }
function toKey(y, m, d) { return `${y}-${pad(m + 1)}-${pad(d)}`; }
function daysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
function firstDay(y, m) { return new Date(y, m, 1).getDay(); }

function getStatus(item) {
  const today = new Date().toISOString().slice(0, 10);
  if (item.adminDone)   return { label: "Admin Done", cls: "bg-blue-100 text-blue-700" };
  if (item.leaveStatus) return { label: "Leave",      cls: "bg-slate-100 text-slate-500" };
  if (item.actualDate)  return { label: "Completed",  cls: "bg-emerald-100 text-emerald-700" };
  if (item.taskStartDate < today) return { label: "Overdue", cls: "bg-red-100 text-red-700" };
  return { label: "Pending", cls: "bg-amber-100 text-amber-700" };
}

function initials(name) {
  return name.split(/[\s.]+/).slice(0, 2).map(s => s[0]?.toUpperCase() ?? "").join("") || "?";
}

export default function VSnapCalendar() {
  const now = new Date();
  const [year,  setYear]  = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [selectedDate, setSelectedDate] = useState(null);

  const prevMonth = () => { if (month === 0) { setYear(y => y - 1); setMonth(11); } else setMonth(m => m - 1); setSelectedDate(null); };
  const nextMonth = () => { if (month === 11) { setYear(y => y + 1); setMonth(0); } else setMonth(m => m + 1); setSelectedDate(null); };

  const calendarSummary = {};
  CHECKLIST_TASKS.forEach(t => {
    const k = t.taskStartDate;
    calendarSummary[k] = (calendarSummary[k] || 0) + 1;
  });

  const numDays = daysInMonth(year, month);
  const startDay = firstDay(year, month);
  const cells = Array.from({ length: startDay + numDays }, (_, i) => (i < startDay ? null : i - startDay + 1));
  const todayKey = toKey(now.getFullYear(), now.getMonth(), now.getDate());

  const dayChecklistTasks = selectedDate ? CHECKLIST_TASKS.filter(t => t.taskStartDate === selectedDate) : [];
  const dayDelegations    = selectedDate ? DELEGATIONS.filter(d => d.taskStartDate?.slice(0, 10) === selectedDate) : [];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto space-y-5">

        {/* Header */}
        <div className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4">
          <div className="p-3 bg-sky-50 rounded-xl">
            <Calendar className="w-6 h-6 text-sky-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Calendar</h1>
            <p className="text-sm text-gray-500 mt-0.5">Monthly view of tasks and delegations</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Calendar grid */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Month nav */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronLeft className="h-5 w-5 text-gray-600" />
              </button>
              <h2 className="font-bold text-gray-900">{MONTHS[month]} {year}</h2>
              <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronRight className="h-5 w-5 text-gray-600" />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 border-b border-gray-100">
              {DAYS.map(d => (
                <div key={d} className="py-2 text-center text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  {d}
                </div>
              ))}
            </div>

            {/* Day cells */}
            <div className="grid grid-cols-7">
              {cells.map((day, i) => {
                if (!day) return <div key={i} className="min-h-[60px] border-b border-r border-gray-50 bg-gray-50/50" />;
                const key = toKey(year, month, day);
                const count = calendarSummary[key] || 0;
                const isToday = key === todayKey;
                const isSel = key === selectedDate;
                return (
                  <button key={i} onClick={() => setSelectedDate(isSel ? null : key)}
                    className={`min-h-[60px] border-b border-r border-gray-50 p-1.5 text-left transition-colors group ${
                      isSel ? "bg-sky-50" : "hover:bg-gray-50"
                    }`}
                  >
                    <div className={`w-7 h-7 flex items-center justify-center rounded-full text-sm font-semibold mb-1 ${
                      isToday ? "bg-sky-600 text-white" : isSel ? "bg-sky-100 text-sky-700" : "text-gray-700 group-hover:bg-gray-100"
                    }`}>
                      {day}
                    </div>
                    {count > 0 && (
                      <div className="flex flex-wrap gap-0.5">
                        <span className="w-2 h-2 rounded-full bg-sky-400" title={`${count} tasks`} />
                        {count > 1 && <span className="text-[9px] text-gray-400 leading-none mt-0.5">+{count}</span>}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 px-5 py-3 border-t border-gray-100 text-xs text-gray-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-600" /> Today
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-400" /> Has Tasks
              </div>
            </div>
          </div>

          {/* Day detail panel */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            {!selectedDate ? (
              <div className="flex flex-col items-center justify-center h-full py-16 gap-3">
                <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-sky-400" />
                </div>
                <p className="text-sm text-gray-400 text-center">Click a date to view tasks</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                  <h3 className="font-bold text-gray-900 text-sm">
                    {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-IN", {
                      weekday: "short", day: "numeric", month: "short", year: "numeric"
                    })}
                  </h3>
                  <button onClick={() => setSelectedDate(null)} className="p-1 hover:bg-gray-100 rounded-lg">
                    <X className="h-4 w-4 text-gray-400" />
                  </button>
                </div>

                <div className="overflow-y-auto max-h-[500px]">
                  {/* Checklist tasks */}
                  {dayChecklistTasks.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border-b border-gray-100">
                        <ListChecks className="h-3.5 w-3.5 text-sky-500" />
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                          Checklist ({dayChecklistTasks.length})
                        </span>
                      </div>
                      {dayChecklistTasks.map(t => {
                        const st = getStatus(t);
                        return (
                          <div key={t.id} className="px-4 py-3 border-b border-gray-50 hover:bg-gray-50">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-gray-800 truncate">{t.taskCode}</p>
                                <p className="text-xs text-gray-400 mt-0.5 truncate">{t.description}</p>
                                <div className="flex items-center gap-1.5 mt-1.5">
                                  <div className="w-4 h-4 rounded-full bg-sky-100 flex items-center justify-center text-[9px] font-bold text-sky-600">
                                    {initials(t.assignedUser.username)}
                                  </div>
                                  <span className="text-[10px] text-gray-400">{t.assignedUser.username}</span>
                                </div>
                              </div>
                              <span className={`flex-shrink-0 text-[10px] px-2 py-0.5 rounded-full font-medium ${st.cls}`}>
                                {st.label}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Delegations */}
                  {dayDelegations.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border-b border-gray-100">
                        <ArrowRightLeft className="h-3.5 w-3.5 text-purple-500" />
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                          Delegations ({dayDelegations.length})
                        </span>
                      </div>
                      {dayDelegations.map(d => (
                        <div key={d.id} className="px-4 py-3 border-b border-gray-50 hover:bg-gray-50">
                          <p className="text-sm font-medium text-gray-800">{d.taskCode}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{d.description}</p>
                          <div className="flex items-center justify-between mt-1.5">
                            <span className="text-[10px] text-gray-400">{d.assignedUser.username}</span>
                            <span className="text-[10px] text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                              {d.status.replace(/_/g, " ")}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {dayChecklistTasks.length === 0 && dayDelegations.length === 0 && (
                    <div className="py-12 text-center text-gray-400 text-sm">No tasks on this day</div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
