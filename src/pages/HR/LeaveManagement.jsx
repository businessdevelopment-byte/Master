import React, { useState, useEffect } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { LEAVE_REQUESTS, EMPLOYEES } from '../../data/hrDummyData';

const LeaveManagement = () => {
  const [tab, setTab] = useState('pending');
  const [search, setSearch] = useState('');
  const [leaves, setLeaves] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ employeeName: '', employeeId: '', designation: '', hodName: '', leaveType: 'Casual Leave', fromDate: '', toDate: '', reason: '' });

  useEffect(() => { setLeaves(LEAVE_REQUESTS); }, []);

  const days = (from, to) => {
    if (!from || !to) return 0;
    const d = (new Date(to) - new Date(from)) / (1000 * 60 * 60 * 24) + 1;
    return d > 0 ? d : 0;
  };

  const handleEmployeeSelect = (name) => {
    const emp = EMPLOYEES.find(e => e.candidateName === name);
    setForm(f => ({ ...f, employeeName: name, employeeId: emp?.joiningNo || '', designation: emp?.designation || '' }));
  };

  const handleSubmit = () => {
    const newLeave = {
      timestamp: new Date().toISOString().split('T')[0],
      serialNo: `LV${String(leaves.length + 1).padStart(3, '0')}`,
      employeeId: form.employeeId,
      employeeName: form.employeeName,
      startDate: form.fromDate,
      endDate: form.toDate,
      remark: form.reason,
      days: days(form.fromDate, form.toDate),
      status: 'Pending',
      leaveType: form.leaveType,
    };
    setLeaves(prev => [newLeave, ...prev]);
    setShowModal(false);
    setForm({ employeeName: '', employeeId: '', designation: '', hodName: '', leaveType: 'Casual Leave', fromDate: '', toDate: '', reason: '' });
  };

  const handleApprove = (idx) => setLeaves(prev => prev.map((l, i) => i === idx ? { ...l, status: 'Approved' } : l));
  const handleReject = (idx) => setLeaves(prev => prev.map((l, i) => i === idx ? { ...l, status: 'Rejected' } : l));

  const filtered = (status) => leaves.filter(l => l.status === status && (
    l.employeeName?.toLowerCase().includes(search.toLowerCase()) || l.employeeId?.toLowerCase().includes(search.toLowerCase())
  ));

  const statusBadge = (s) => {
    if (s === 'Approved') return 'bg-green-100 text-green-700';
    if (s === 'Rejected') return 'bg-red-100 text-red-700';
    return 'bg-yellow-100 text-yellow-700';
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Leave Management</h1>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
          <Plus size={16} /> New Leave Request
        </button>
      </div>
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      </div>
      <div className="flex gap-2">
        {['pending', 'approved', 'rejected'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize ${tab === t ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{t} Leaves</button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>{['Employee ID', 'Name', 'From', 'To', 'Days', 'Reason', 'Leave Type', ...(tab === 'pending' ? ['Actions'] : [])].map(h => (
              <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
            ))}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered(tab.charAt(0).toUpperCase() + tab.slice(1)).map((l, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-indigo-600">{l.employeeId}</td>
                <td className="px-4 py-3">{l.employeeName}</td>
                <td className="px-4 py-3">{l.startDate}</td>
                <td className="px-4 py-3">{l.endDate}</td>
                <td className="px-4 py-3 text-center">{l.days}</td>
                <td className="px-4 py-3">{l.remark}</td>
                <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusBadge(tab)}`}>{l.leaveType}</span></td>
                {tab === 'pending' && (
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => handleApprove(leaves.indexOf(l))} className="bg-green-600 text-white px-2 py-1 rounded text-xs hover:bg-green-700">Approve</button>
                      <button onClick={() => handleReject(leaves.indexOf(l))} className="bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700">Reject</button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-2xl max-h-screen overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b sticky top-0 bg-white">
              <h2 className="text-lg font-bold text-gray-800">New Leave Request</h2>
              <button onClick={() => setShowModal(false)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Employee Name</label>
                <select value={form.employeeName} onChange={e => handleEmployeeSelect(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option value="">Select Employee</option>
                  {EMPLOYEES.map(e => <option key={e.joiningNo}>{e.candidateName}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Employee ID</label>
                  <input disabled value={form.employeeId} className="w-full border rounded-lg px-3 py-2 text-sm bg-gray-50" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Designation</label>
                  <input disabled value={form.designation} className="w-full border rounded-lg px-3 py-2 text-sm bg-gray-50" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Leave Type</label>
                <select value={form.leaveType} onChange={e => setForm(f => ({ ...f, leaveType: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  {['Casual Leave', 'Sick Leave', 'Earned Leave'].map(v => <option key={v}>{v}</option>)}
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
              <button onClick={handleSubmit} disabled={!form.employeeName || !form.fromDate || !form.toDate || !form.reason}
                className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaveManagement;
