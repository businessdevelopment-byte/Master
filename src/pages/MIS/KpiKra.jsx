import React, { useState, useMemo } from "react";
import { BarChart2, Search } from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { employees } from "../../data/mockData";

const DUMMY_KPI = [
  { id: 0, name: "Pratap Kumar",   department: "Engineering", kpi: "Task Completion Rate",     kra: "Deliver 95%+ tasks on time weekly",   target: 100, achieved: 92, percentage: 92, period: "Q2 2025", remarks: "Consistently above target" },
  { id: 1, name: "Pratap Kumar",   department: "Engineering", kpi: "Code Quality Score",        kra: "Maintain bug rate below 2%",           target: 100, achieved: 98, percentage: 98, period: "Q2 2025", remarks: "Excellent quality maintained" },
  { id: 2, name: "Chetan Sharma",  department: "Design",      kpi: "Design Delivery Speed",     kra: "Complete UI designs within SLA",       target: 95,  achieved: 88, percentage: 93, period: "Q2 2025", remarks: "Minor delays in mockup cycles" },
  { id: 3, name: "Chetan Sharma",  department: "Design",      kpi: "Client Satisfaction",       kra: "Achieve 4.5+ feedback rating",         target: 100, achieved: 90, percentage: 90, period: "Q2 2025", remarks: "Good overall feedback" },
  { id: 4, name: "Digendra Patel", department: "Marketing",   kpi: "Campaign ROI",              kra: "Generate 3x ROI on digital campaigns", target: 100, achieved: 75, percentage: 75, period: "Q2 2025", remarks: "Needs improvement in targeting" },
  { id: 5, name: "Digendra Patel", department: "Marketing",   kpi: "Lead Generation",           kra: "Generate 200+ leads per month",        target: 200, achieved: 162, percentage: 81, period: "Q2 2025", remarks: "Below target, reviewing strategy" },
  { id: 6, name: "Durgesh Gupta",  department: "Sales",       kpi: "Sales Conversion Rate",     kra: "Convert 30%+ of qualified leads",      target: 100, achieved: 97, percentage: 97, period: "Q2 2025", remarks: "Top performer this quarter" },
  { id: 7, name: "Durgesh Gupta",  department: "Sales",       kpi: "Revenue Target Achievement",kra: "Achieve monthly revenue goal",         target: 100, achieved: 95, percentage: 95, period: "Q2 2025", remarks: "On track" },
  { id: 8, name: "Vikash Singh",   department: "Engineering", kpi: "System Uptime",             kra: "Maintain 99.5%+ uptime",               target: 100, achieved: 99, percentage: 99, period: "Q2 2025", remarks: "Excellent reliability" },
  { id: 9, name: "Anubhav Kumar",  department: "IT",          kpi: "Ticket Resolution Time",    kra: "Resolve 90%+ tickets within 24 hrs",   target: 100, achieved: 91, percentage: 91, period: "Q2 2025", remarks: "Good resolution rate" },
  { id: 10, name: "Muzammil Ahmed",department: "Operations",  kpi: "Process Efficiency",        kra: "Reduce manual effort by 20%",          target: 100, achieved: 86, percentage: 86, period: "Q2 2025", remarks: "Steady improvement" },
  { id: 11, name: "Pooja Verma",   department: "HR",          kpi: "Recruitment SLA",           kra: "Fill positions within 30 days",        target: 100, achieved: 94, percentage: 94, period: "Q2 2025", remarks: "Good hiring velocity" },
];

const KpiKra = () => {
  const { user } = useAuthStore();
  const [kpiData] = useState(DUMMY_KPI);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");

  const uniqueDepartments = useMemo(() => [...new Set(kpiData.map(r => r.department))].filter(Boolean).sort(), [kpiData]);

  const filteredData = useMemo(() => kpiData.filter(r => {
    const matchesSearch =
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.kpi.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.kra.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = filterDepartment === "all" || r.department === filterDepartment;
    return matchesSearch && matchesDept;
  }), [kpiData, searchQuery, filterDepartment]);

  const getAchievementColor = (pct) => {
    const p = parseFloat(pct) || 0;
    if (p >= 90) return "bg-green-100 text-green-800";
    if (p >= 70) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
          <p className="text-gray-600 font-medium">Loading KPI/KRA Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-full mx-auto">
        <div className="mb-6 flex items-center gap-3">
          <BarChart2 className="w-6 h-6 text-purple-600" />
          <h1 className="text-xl font-bold text-gray-900">KPI / KRA Tracker</h1>
          <span className="ml-auto text-sm text-gray-500 bg-white border border-gray-200 rounded px-3 py-1 shadow-sm">
            {filteredData.length} records
          </span>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-5">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by name, KPI or KRA..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="w-full md:w-56">
              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500 bg-white"
              >
                <option value="all">All Departments</option>
                {uniqueDepartments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">#</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Department</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">KPI</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">KRA</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Target</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Achieved</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Achievement %</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Period</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Remarks</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {filteredData.length > 0 ? (
                  filteredData.map((r, idx) => (
                    <tr key={r.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-500 text-center">{idx + 1}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{r.name}</td>
                      <td className="px-4 py-3 text-gray-600">{r.department || "-"}</td>
                      <td className="px-4 py-3 text-gray-700">{r.kpi || "-"}</td>
                      <td className="px-4 py-3 text-gray-700">{r.kra || "-"}</td>
                      <td className="px-4 py-3 text-right text-gray-700">{r.target}</td>
                      <td className="px-4 py-3 text-right text-gray-700">{r.achieved}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${getAchievementColor(r.percentage)}`}>
                          {r.percentage}%
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{r.period || "-"}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs max-w-xs">{r.remarks || "-"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" className="px-6 py-12 text-center text-gray-400 italic">No KPI/KRA records found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KpiKra;
