import React, { useState, useEffect } from 'react';
import { Search, Download } from 'lucide-react';
import { ATTENDANCE_MONTHLY } from '../../data/hrDummyData';

const Attendance = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setData(ATTENDANCE_MONTHLY);
  }, []);

  const filtered = data.filter(e =>
    e.name?.toLowerCase().includes(search.toLowerCase()) ||
    e.empId?.toLowerCase().includes(search.toLowerCase()) ||
    e.designation?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Attendance (Monthly)</h1>
        <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700">
          <Download size={16} /> Download Excel
        </button>
      </div>

      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input type="text" placeholder="Search employees..." value={search} onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              {['Year', 'Employee ID', 'Name', 'Designation', 'Month', 'Punch Days', 'Absent', 'Total Days', 'Late Days', 'Late Not Allowed', 'Late Allowed', 'Punch Miss', 'Holidays', 'Download'].map(h => (
                <th key={h} className="px-3 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((e, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-3 py-3">{e.year}</td>
                <td className="px-3 py-3 font-medium text-indigo-600">{e.empId}</td>
                <td className="px-3 py-3 whitespace-nowrap">{e.name}</td>
                <td className="px-3 py-3 whitespace-nowrap">{e.designation}</td>
                <td className="px-3 py-3">{e.month}</td>
                <td className="px-3 py-3 text-center">{e.punchDays}</td>
                <td className="px-3 py-3 text-center text-red-600">{e.absents}</td>
                <td className="px-3 py-3 text-center">{e.totalWorking}</td>
                <td className="px-3 py-3 text-center text-amber-600">{e.lateDays}</td>
                <td className="px-3 py-3 text-center text-red-500">{e.lateNotAllowed}</td>
                <td className="px-3 py-3 text-center text-green-600">{e.lateAllowed}</td>
                <td className="px-3 py-3 text-center">{e.punchMiss}</td>
                <td className="px-3 py-3 text-center">{e.holidays}</td>
                <td className="px-3 py-3">
                  <button className="text-indigo-600 hover:underline text-xs"><Download size={14} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;
