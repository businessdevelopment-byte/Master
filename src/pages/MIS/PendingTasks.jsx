import React, { useState, useEffect, useMemo } from "react";
import { Clock, Search, Filter, Loader2, AlertTriangle, User, CheckCircle2 } from "lucide-react";

const PendingTasks = () => {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterPerson, setFilterPerson] = useState("all");

  useEffect(() => {
    const fetchPendingTasks = async () => {
      try {
        setLoading(true);
        const scriptUrl = import.meta.env.VITE_APPS_SCRIPT_URL;
        if (!scriptUrl) {
          setLoading(false);
          return;
        }
        const response = await fetch(`${scriptUrl}?sheet=Tasks`);
        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          const parsed = result.data.slice(1).map((row, idx) => ({
            id: idx,
            fmsName: row[0] || "",
            taskName: row[1] || "",
            personName: row[2] || "",
            description: row[3] || "",
            dueDate: row[4] || "",
            status: row[5] || "pending",
            image: row[6] || "",
            priority: row[7] || "medium",
          })).filter(t => t.status === "pending" || t.status === "in-progress");
          setTasks(parsed);
        }
      } catch (error) {
        console.error("Error fetching pending tasks:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPendingTasks();
  }, []);

  const uniquePersons = useMemo(() => [...new Set(tasks.map(t => t.personName))].sort(), [tasks]);

  const filteredTasks = useMemo(() => tasks.filter(task => {
    const matchesSearch =
      task.personName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.taskName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.fmsName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = filterPriority === "all" || task.priority === filterPriority;
    const matchesPerson = filterPerson === "all" || task.personName === filterPerson;
    return matchesSearch && matchesPriority && matchesPerson;
  }), [tasks, searchQuery, filterPriority, filterPerson]);

  const priorityColors = {
    high: "bg-red-100 text-red-700 border-red-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    low: "bg-green-100 text-green-700 border-green-200",
  };

  const statusColors = {
    pending: "bg-orange-100 text-orange-700",
    "in-progress": "bg-blue-100 text-blue-700",
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
          <p className="text-gray-600 font-medium">Loading Pending Tasks...</p>
        </div>
      </div>
    );
  }

  const overdueCount = filteredTasks.filter(t => isOverdue(t.dueDate)).length;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 flex items-center gap-3">
          <Clock className="w-6 h-6 text-orange-600" />
          <h1 className="text-xl font-bold text-gray-900">Pending Tasks</h1>
          <span className="ml-auto text-sm text-gray-500 bg-white border border-gray-200 rounded px-3 py-1 shadow-sm">
            {filteredTasks.length} pending
          </span>
        </div>

        {overdueCount > 0 && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0" />
            <p className="text-sm text-red-700 font-medium">{overdueCount} overdue task{overdueCount > 1 ? 's' : ''} need attention</p>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-5">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search tasks, persons, projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="w-full md:w-44">
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500 bg-white"
              >
                <option value="all">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            <div className="w-full md:w-52">
              <select
                value={filterPerson}
                onChange={(e) => setFilterPerson(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500 bg-white"
              >
                <option value="all">All Persons</option>
                {uniquePersons.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3 opacity-50" />
            <p className="text-gray-500 text-sm italic">No pending tasks found.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`bg-white rounded-xl shadow-sm border p-5 hover:shadow-md transition-shadow ${isOverdue(task.dueDate) ? 'border-red-200 bg-red-50/20' : 'border-gray-100'}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <User size={16} className="text-gray-500" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-gray-900 text-sm">{task.personName}</span>
                        <span className="text-xs text-gray-400">&bull;</span>
                        <span className="text-xs text-gray-500">{task.fmsName}</span>
                      </div>
                      <p className="font-bold text-gray-800 mt-0.5 truncate">{task.taskName}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${priorityColors[task.priority] || priorityColors.medium}`}>
                      {task.priority}
                    </span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[task.status] || statusColors.pending}`}>
                      {task.status}
                    </span>
                  </div>
                </div>

                {task.description && (
                  <p className="text-sm text-gray-500 mt-3 line-clamp-2">{task.description}</p>
                )}

                {task.dueDate && (
                  <div className={`flex items-center gap-1.5 text-xs mt-3 ${isOverdue(task.dueDate) ? 'text-red-600 font-medium' : 'text-gray-400'}`}>
                    {isOverdue(task.dueDate) && <AlertTriangle size={12} />}
                    <Clock size={12} />
                    <span>Due: {task.dueDate}</span>
                    {isOverdue(task.dueDate) && <span className="ml-1 font-bold">(OVERDUE)</span>}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingTasks;
