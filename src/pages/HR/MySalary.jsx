import React, { useState, useEffect } from 'react';
import { SALARY_DATA } from '../../data/hrDummyData';

const MySalary = () => {
  const [salaryData, setSalaryData] = useState([]);
  const [yearFilter, setYearFilter] = useState('2026');

  useEffect(() => {
    // Show first employee's salary data for demo
    setSalaryData(SALARY_DATA.filter(s => s.employeeId === 'EMP001'));
  }, []);

  const filtered = salaryData.filter(s => s.year === yearFilter);
  const latest = filtered[0];

  const totalEarnings = filtered.reduce((sum, s) => sum + s.gross, 0);
  const avgSalary = filtered.length ? Math.round(totalEarnings / filtered.length) : 0;
  const totalDed = filtered.reduce((sum, s) => sum + s.totalDeductions, 0);
  const totalOT = filtered.reduce((sum, s) => sum + s.overtime, 0);

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">My Salary</h1>
        <select value={yearFilter} onChange={e => setYearFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="2026">2026</option>
          <option value="2025">2025</option>
        </select>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Earnings', value: `₹${totalEarnings.toLocaleString()}`, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Average Salary', value: `₹${avgSalary.toLocaleString()}`, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Total Deductions', value: `₹${totalDed.toLocaleString()}`, color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Total Overtime', value: `₹${totalOT.toLocaleString()}`, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map(c => (
          <div key={c.label} className={`${c.bg} rounded-xl p-4`}>
            <p className="text-xs text-gray-500 mb-1">{c.label}</p>
            <p className={`text-xl font-bold ${c.color}`}>{c.value}</p>
          </div>
        ))}
      </div>

      {latest && (
        <div className="bg-white rounded-xl shadow-sm border p-5">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Latest Breakdown — {latest.month} {latest.year}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[['Basic Salary', `₹${latest.basicSalary?.toLocaleString()}`, 'text-gray-800'],
              ['Allowances', `₹${(latest.lta + latest.bonus + latest.otherAllowances)?.toLocaleString()}`, 'text-green-600'],
              ['Overtime', `₹${latest.overtime?.toLocaleString()}`, 'text-amber-600'],
              ['Deductions', `₹${latest.totalDeductions?.toLocaleString()}`, 'text-red-600']].map(([l, v, c]) => (
              <div key={l} className="bg-gray-50 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-500 mb-1">{l}</p>
                <p className={`text-lg font-bold ${c}`}>{v}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>{['Month', 'Basic Salary', 'Allowances', 'Overtime', 'Deductions', 'Net Salary', 'Status', 'Pay Date'].map(h => (
              <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
            ))}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(s => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{s.month}</td>
                <td className="px-4 py-3">₹{s.basicSalary?.toLocaleString()}</td>
                <td className="px-4 py-3 text-green-600">₹{(s.lta + s.bonus + s.otherAllowances)?.toLocaleString()}</td>
                <td className="px-4 py-3 text-amber-600">₹{s.overtime?.toLocaleString()}</td>
                <td className="px-4 py-3 text-red-600">₹{s.totalDeductions?.toLocaleString()}</td>
                <td className="px-4 py-3 font-bold text-green-700">₹{s.netSalary?.toLocaleString()}</td>
                <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${s.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{s.status}</span></td>
                <td className="px-4 py-3">{s.payDate || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MySalary;
