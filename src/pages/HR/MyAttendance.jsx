import React, { useState, useEffect } from 'react';
import { ATTENDANCE_DAILY } from '../../data/hrDummyData';

const MyAttendance = () => {
  const [data, setData] = useState([]);
  const [month, setMonth] = useState('June');
  const [year, setYear] = useState('2026');

  useEffect(() => {
    setData(ATTENDANCE_DAILY.filter(a => a.empIdCode === 'EMP001'));
  }, []);

  const filtered = data.filter(a => a.monthName === month && String(a.year) === year);

  const totalDays = filtered.length;
  const present = filtered.filter(a => a.status === 'Present').length;
  const absent = filtered.filter(a => a.status === 'Absent').length;
  const workingHrsArr = filtered.map(a => {
    if (!a.workingHours || a.workingHours === '0:00') return 0;
    const [h, m] = a.workingHours.split(':').map(Number);
    return h + m / 60;
  });
  const totalHrs = workingHrsArr.reduce((s, h) => s + h, 0).toFixed(1);
  const overtimeArr = filtered.map(a => {
    if (!a.overtimeHours || a.overtimeHours === '0:00') return 0;
    const [h, m] = a.overtimeHours.split(':').map(Number);
    return h + m / 60;
  });
  const totalOT = overtimeArr.reduce((s, h) => s + h, 0).toFixed(1);

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const statusColor = (s) => {
    if (s === 'Present') return 'bg-green-100 text-green-700';
    if (s === 'Absent') return 'bg-red-100 text-red-700';
    return 'bg-amber-100 text-amber-700';
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-800">My Attendance</h1>

      <div className="flex gap-3">
        <select value={month} onChange={e => setMonth(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
          {months.map(m => <option key={m}>{m}</option>)}
        </select>
        <select value={year} onChange={e => setYear(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option>2026</option><option>2025</option>
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[['Total Days', totalDays, 'text-gray-700', 'bg-gray-50'],
          ['Present Days', present, 'text-green-700', 'bg-green-50'],
          ['Absent Days', absent, 'text-red-700', 'bg-red-50'],
          ['Working Hours', totalHrs, 'text-blue-700', 'bg-blue-50'],
          ['Overtime Hours', totalOT, 'text-amber-700', 'bg-amber-50']].map(([l, v, c, bg]) => (
          <div key={l} className={`${bg} rounded-xl p-4 text-center`}>
            <p className="text-xs text-gray-500 mb-1">{l}</p>
            <p className={`text-2xl font-bold ${c}`}>{v}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>{['Date', 'Check In', 'Check Out', 'Status', 'Working Hours', 'Overtime'].map(h => (
              <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
            ))}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.length > 0 ? filtered.map((a, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{a.date} <span className="text-gray-400 text-xs">({a.day})</span></td>
                <td className="px-4 py-3">{a.inTime || '—'}</td>
                <td className="px-4 py-3">{a.outTime || '—'}</td>
                <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColor(a.status)}`}>{a.status}</span></td>
                <td className="px-4 py-3">{a.workingHours}</td>
                <td className="px-4 py-3 text-amber-600">{a.overtimeHours}</td>
              </tr>
            )) : (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No attendance records for {month} {year}</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyAttendance;
