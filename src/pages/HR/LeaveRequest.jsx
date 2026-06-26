import React, { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { LEAVE_REQUESTS } from '../../data/hrDummyData';

const LeaveRequest = () => {
  const [leaves, setLeaves] = useState([]);
  const [monthFilter, setMonthFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ leaveType: 'Casual Leave', fromDate: '', toDate: '', reason: '' });

  useEffect(() => {
    // Show EMP001's leaves for demo
    setLeaves(LEAVE_REQUESTS.filter(l => l.employeeId === 'EMP001'));
  }, []);

  const days = (from, to) => {
    if (!from || !to) return 0;
    const d = (new Date(to) - new Date(from)) / (1000 * 60 * 60 * 24) + 1;
    return d > 0 ? d : 0;
  };

  const handleSubmit = () => {
    const newLeave = {
      timestamp: new Date().toISOString().split('T')[0],
      serialNo: `LV${String(leaves.length + 100).padStart(3, '0')}`,
      employeeId: 'EMP001',
      employeeName: 'Rahul Sharma',
      startDate: form.fromDate,
      endDate: form.toDate,
      remark: form.reason,
      days: days(form.fromDate, form.toDate),
      status: 'Pending',
      leaveType: form.leaveType,
    };
    setLeaves(prev => [newLeave, ...prev]);
    setShowModal(false);
    setForm({ leaveType: 'Casual Leave', fromDate: '', toDate: '', reason: '' });
  };

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const filtered = leaves.filter(l => monthFilter ? new Date(l.startDate).getMonth() === months.indexOf(monthFilter) : true);

  const statusColor = (s) => {
    if (s === 'Approved') return 'bg-green-100 text-green-700';
    if (s === 'Rejected') return 'bg-red-100 text-red-700';
    return 'bg-yellow-100 text-yellow-700';
  };

  const usedCasual = leaves.filter(l => l.leaveType === 'Casual Leave' && l.status === 'Approved').reduce((s, l) => s + l.days, 0);
  const usedEarned = leaves.filter(l => l.leaveType === 'Earned Leave' && l.status === 'Approved').reduce((s, l) => s + l.days, 0);
  const usedSick = leaves.filter(l => l.leaveType === 'Sick Leave' && l.status === 'Approved').reduce((s, l) => s + l.days, 0);

  const balances = [
    { type: 'Casual Leave', used: usedCasual, total: 12, color: 'indigo' },
    { type: 'Earned Leave', used: usedEarned, total: 21, color: 'green' },
    { type: 'Sick Leave', used: usedSick, total: 7, color: 'amber' },
  ];

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Leave Request</h1>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
          <Plus size={16} /> New Leave Request
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {balances.map(b => (
          <div key={b.type} className={`bg-white rounded-xl border shadow-sm p-5`}>
            <p className="text-sm font-medium text-gray-600 mb-2">{b.type}</p>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-gray-800">{b.total - b.used}</span>
              <span className="text-sm text-gray-400 mb-1">/ {b.total} remaining</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div className={`bg-${b.color}-500 h-1.5 rounded-full`} style={{ width: `${Math.min((b.used / b.total) * 100, 100)}%` }} />
            </div>
            <p className="text-xs text-gray-400 mt-1">{b.used} used</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-700">Leave History</h2>
        <select value={monthFilter} onChange={e => setMonthFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="">All Months</option>
          {months.map(m => <option key={m}>{m}</option>)}
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>{['Leave Type', 'From Date', 'To Date', 'Days', 'Reason', 'Status', 'Applied Date'].map(h => (
              <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
            ))}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((l, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{l.leaveType}</td>
                <td className="px-4 py-3">{l.startDate}</td>
                <td className="px-4 py-3">{l.endDate}</td>
                <td className="px-4 py-3 text-center">{l.days}</td>
                <td className="px-4 py-3">{l.remark}</td>
                <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColor(l.status)}`}>{l.status}</span></td>
                <td className="px-4 py-3 text-gray-500">{l.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="text-lg font-bold text-gray-800">New Leave Request</h2>
              <button onClick={() => setShowModal(false)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Leave Type</label>
                <select value={form.leaveType} onChange={e => setForm(f => ({ ...f, leaveType: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>Casual Leave</option><option>Sick Leave</option><option>Earned Leave</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">From Date</label>
                  <input type="date" value={form.fromDate} onChange={e => setForm(f => ({ ...f, fromDate: e.target.value }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">To Date</label>
                  <input type="date" value={form.toDate} onChange={e => setForm(f => ({ ...f, toDate: e.target.value }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              {form.fromDate && form.toDate && (
                <p className="text-sm text-indigo-600 font-medium">Total Days: {days(form.fromDate, form.toDate)}</p>
              )}
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Reason</label>
                <textarea value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} rows={3}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Reason for leave..." />
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t">
              <button onClick={() => setShowModal(false)} className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50">Cancel</button>
              <button onClick={handleSubmit} disabled={!form.fromDate || !form.toDate || !form.reason}
                className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaveRequest;
