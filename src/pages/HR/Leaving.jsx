import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { EMPLOYEES, LEAVING_EMPLOYEES } from '../../data/hrDummyData';

const Leaving = () => {
  const [tab, setTab] = useState('pending');
  const [search, setSearch] = useState('');
  const [pending, setPending] = useState([]);
  const [history, setHistory] = useState([]);
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [form, setForm] = useState({ dateOfLeaving: '', mobileNumber: '', reasonOfLeaving: '' });

  useEffect(() => {
    setPending(EMPLOYEES.filter(e => e.status === 'Active'));
    setHistory(LEAVING_EMPLOYEES);
  }, []);

  const handleSubmit = () => {
    const leaving = {
      timestamp: new Date().toISOString().split('T')[0],
      employeeId: selectedEmp.joiningNo,
      name: selectedEmp.candidateName,
      fatherName: selectedEmp.fatherName,
      dateOfJoining: selectedEmp.dateOfJoining,
      dateOfLeaving: form.dateOfLeaving,
      workingLocation: selectedEmp.joiningPlace,
      designation: selectedEmp.designation,
      salary: selectedEmp.salary,
      mobileNo: form.mobileNumber,
      firmName: selectedEmp.companyName,
      reasonOfLeaving: form.reasonOfLeaving,
      plannedDate: form.dateOfLeaving,
      actual: form.dateOfLeaving,
    };
    setHistory(prev => [leaving, ...prev]);
    setPending(prev => prev.filter(e => e.joiningNo !== selectedEmp.joiningNo));
    setSelectedEmp(null);
    setForm({ dateOfLeaving: '', mobileNumber: '', reasonOfLeaving: '' });
  };

  const filteredPending = pending.filter(e =>
    e.candidateName?.toLowerCase().includes(search.toLowerCase()) || e.joiningNo?.toLowerCase().includes(search.toLowerCase())
  );
  const filteredHistory = history.filter(e =>
    e.name?.toLowerCase().includes(search.toLowerCase()) || e.employeeId?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-800">Leaving</h1>
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input type="text" placeholder="Search employees..." value={search} onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      </div>
      <div className="flex gap-2">
        {['pending', 'history'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize ${tab === t ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{t}</button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        {tab === 'pending' ? (
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>{['Action', 'Employee ID', 'Name', 'Father Name', 'Date Of Joining', 'Designation', 'Salary'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredPending.map(e => (
                <tr key={e.joiningNo} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <button onClick={() => setSelectedEmp(e)} className="bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-medium hover:bg-red-700">Mark Leaving</button>
                  </td>
                  <td className="px-4 py-3 font-medium text-indigo-600">{e.joiningNo}</td>
                  <td className="px-4 py-3">{e.candidateName}</td>
                  <td className="px-4 py-3">{e.fatherName}</td>
                  <td className="px-4 py-3">{e.dateOfJoining}</td>
                  <td className="px-4 py-3">{e.designation}</td>
                  <td className="px-4 py-3">₹{Number(e.salary).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>{['Employee ID', 'Name', 'Date Of Joining', 'Date Of Leaving', 'Designation', 'Reason Of Leaving'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredHistory.map((e, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-indigo-600">{e.employeeId}</td>
                  <td className="px-4 py-3">{e.name}</td>
                  <td className="px-4 py-3">{e.dateOfJoining}</td>
                  <td className="px-4 py-3 text-red-600">{e.dateOfLeaving}</td>
                  <td className="px-4 py-3">{e.designation}</td>
                  <td className="px-4 py-3">{e.reasonOfLeaving}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedEmp && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="text-lg font-bold text-gray-800">Mark Employee Leaving</h2>
              <button onClick={() => setSelectedEmp(null)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Employee ID</label>
                  <input disabled value={selectedEmp.joiningNo} className="w-full border rounded-lg px-3 py-2 text-sm bg-gray-50" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Name</label>
                  <input disabled value={selectedEmp.candidateName} className="w-full border rounded-lg px-3 py-2 text-sm bg-gray-50" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Date Of Leaving</label>
                <input type="date" value={form.dateOfLeaving} onChange={e => setForm(f => ({ ...f, dateOfLeaving: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Mobile Number</label>
                <input value={form.mobileNumber} onChange={e => setForm(f => ({ ...f, mobileNumber: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Mobile number" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Reason Of Leaving</label>
                <textarea value={form.reasonOfLeaving} onChange={e => setForm(f => ({ ...f, reasonOfLeaving: e.target.value }))} rows={3}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Reason..." />
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t">
              <button onClick={() => setSelectedEmp(null)} className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">Cancel</button>
              <button onClick={handleSubmit} disabled={!form.dateOfLeaving || !form.reasonOfLeaving}
                className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 disabled:opacity-50">Confirm Leaving</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaving;
