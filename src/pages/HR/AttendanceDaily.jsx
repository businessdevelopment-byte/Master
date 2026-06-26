import React, { useState, useEffect } from 'react';
import { Search, Download } from 'lucide-react';
import { ATTENDANCE_DAILY } from '../../data/hrDummyData';

const AttendanceDaily = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    setData(ATTENDANCE_DAILY);
  }, []);

  const filtered = data.filter(e => {
    const matchSearch = e.name?.toLowerCase().includes(search.toLowerCase()) || e.empIdCode?.toLowerCase().includes(search.toLowerCase());
    const matchStart = startDate ? e.date >= startDate : true;
    const matchEnd = endDate ? e.date <= endDate : true;
    return matchSearch && matchStart && matchEnd;
  });

  const statusColor = (s) => {
    if (s === 'Present') return 'text-green-600 bg-green-50';
    if (s === 'Absent') return 'text-red-600 bg-red-50';
    if (s === 'Late') return 'text-amber-600 bg-amber-50';
    return 'text-gray-600';
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-800">Attendance (Daily)</h1>

      <div className="flex flex-wrap gap-3 items-end">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Start Date</label>
          <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">End Date</label>
          <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700">
          <Download size={16} /> Download
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              {['Year', 'Month', 'Date', 'Day', 'Company', 'Emp ID', 'Name', 'Designation', 'Holiday', 'Working Day', 'N-Holiday', 'Status', 'In Time', 'Out Time', 'Working Hrs', 'Late Min', 'Early Out', 'Overtime', 'Punch Miss', 'Remarks'].map(h => (
                <th key={h} className="px-3 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((e, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-3 py-3">{e.year}</td>
                <td className="px-3 py-3">{e.monthName}</td>
                <td className="px-3 py-3 whitespace-nowrap">{e.date}</td>
                <td className="px-3 py-3">{e.day}</td>
                <td className="px-3 py-3">{e.companyName}</td>
                <td className="px-3 py-3 font-medium text-indigo-600">{e.empIdCode}</td>
                <td className="px-3 py-3 whitespace-nowrap">{e.name}</td>
                <td className="px-3 py-3 whitespace-nowrap">{e.designation}</td>
                <td className="px-3 py-3">{e.holiday}</td>
                <td className="px-3 py-3">{e.workingDay}</td>
                <td className="px-3 py-3">{e.nHoliday}</td>
                <td className="px-3 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusColor(e.status)}`}>{e.status}</span>
                </td>
                <td className="px-3 py-3">{e.inTime || '—'}</td>
                <td className="px-3 py-3">{e.outTime || '—'}</td>
                <td className="px-3 py-3">{e.workingHours}</td>
                <td className="px-3 py-3 text-amber-600">{e.lateMinutes || 0}</td>
                <td className="px-3 py-3">{e.earlyOut || 0}</td>
                <td className="px-3 py-3 text-green-600">{e.overtimeHours}</td>
                <td className="px-3 py-3">{e.punchMiss}</td>
                <td className="px-3 py-3">{e.remarks || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceDaily;
