import React, { useState, useEffect } from "react";
import { Calendar, Clock, User, CheckCircle2, Loader2, Search, Filter } from "lucide-react";
import { getDisplayableImageUrl } from "../../utils/imageUtils";

const TodayTasks = () => {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    const fetchTasks = async () => {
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
          const today = new Date().toDateString();
          const parsed = result.data.slice(1).map((row, idx) => ({
            id: idx,
            fmsName: row[0] || "",
            taskName: row[1] || "",
            personName: row[2] || "",
            description: row[3] || "",
            dueDate: row[4] || "",
            status: row[5] || "pending",
            image: row[6] || "",
            todayTask: row[7] || "",
          })).filter(t => {
            const taskDate = t.dueDate ? new Date(t.dueDate).toDateString() : "";
            return taskDate === today || t.todayTask;
          });
          setTasks(parsed);
        }
      } catch (error) {
        console.error("Error fetching today tasks:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter(task => {
    const matchesSearch =
      task.personName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.taskName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.fmsName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || task.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statusColors = {
    completed: "bg-green-100 text-green-800 border-green-200",
    "in-progress": "bg-yellow-100 text-yellow-800 border-yellow-200",
    pending: "bg-red-100 text-red-800 border-red-200",
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
          <p className="text-gray-600 font-medium">Loading Today's Tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 flex items-center gap-3">
          <Calendar className="w-6 h-6 text-blue-600" />
          <h1 className="text-xl font-bold text-gray-900">Today's Tasks</h1>
          <span className="ml-auto text-sm text-gray-500 bg-white border border-gray-200 rounded px-3 py-1 shadow-sm">
            {filteredTasks.length} tasks
          </span>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-5">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by person, task or project..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="w-full md:w-48">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500 bg-white"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3 opacity-50" />
            <p className="text-gray-500 text-sm italic">No tasks for today.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTasks.map((task) => (
              <div key={task.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center overflow-hidden">
                      {task.image ? (
                        <img src={getDisplayableImageUrl(task.image)} alt={task.personName} className="w-full h-full object-cover" />
                      ) : (
                        <User size={18} className="text-blue-400" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{task.personName}</p>
                      <p className="text-xs text-gray-500">{task.fmsName}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColors[task.status] || statusColors.pending}`}>
                    {task.status}
                  </span>
                </div>

                <h3 className="font-bold text-gray-800 text-sm mb-2">{task.taskName}</h3>
                {task.todayTask && (
                  <p className="text-xs text-gray-600 bg-blue-50 rounded p-2 mb-2 border-l-2 border-blue-300">
                    {task.todayTask}
                  </p>
                )}
                {task.description && (
                  <p className="text-xs text-gray-500 mb-3 line-clamp-2">{task.description}</p>
                )}

                {task.dueDate && (
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock size={12} />
                    <span>Due: {task.dueDate}</span>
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

export default TodayTasks;
