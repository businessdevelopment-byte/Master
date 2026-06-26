import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { EMPLOYEES } from '../../data/hrDummyData';

const TASKS = [
  { key: 'checkSalarySlipResume', label: 'Check Salary Slip & Resume' },
  { key: 'offerLetterReceived', label: 'Offer Letter Received' },
  { key: 'welcomeMeeting', label: 'Welcome Meeting' },
  { key: 'biometricAccess', label: 'Biometric Access' },
  { key: 'officialEmailId', label: 'Official Email ID' },
  { key: 'assignAssets', label: 'Assign Assets' },
  { key: 'pfEsic', label: 'PF / ESIC' },
  { key: 'companyDirectory', label: 'Company Directory' },
];

const AfterJoiningWork = () => {
  const [tab, setTab] = useState('pending');
  const [search, setSearch] = useState('');
  const [pending, setPending] = useState([]);
  const [done, setDone] = useState([]);
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [checks, setChecks] = useState({});

  useEffect(() => {
    setPending(EMPLOYEES.filter(e => e.status === 'Active'));
  }, []);

  const handleSubmit = () => {
    setDone(prev => [...prev, { ...selectedEmp, completedTasks: checks, status: 'Completed' }]);
    setPending(prev => prev.filter(e => e.joiningNo !== selectedEmp.joiningNo));
    setSelectedEmp(null);
    setChecks({});
  };

  const openModal = (emp) => {
    setSelectedEmp(emp);
    const initial = {};
    TASKS.forEach(t => { initial[t.key] = false; });
    setChecks(initial);
  };

  const filteredPending = pending.filter(e =>
    e.candidateName?.toLowerCase().includes(search.toLowerCase()) || e.joiningNo?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-800">After Joining Work</h1>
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
                    <button onClick={() => openModal(e)} className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs font-medium hover:bg-indigo-700">Process</button>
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
              <tr>{['Employee ID', 'Name', 'Designation', 'Date Of Joining', 'Status'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {done.map((e, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-indigo-600">{e.joiningNo}</td>
                  <td className="px-4 py-3">{e.candidateName}</td>
                  <td className="px-4 py-3">{e.designation}</td>
                  <td className="px-4 py-3">{e.dateOfJoining}</td>
                  <td className="px-4 py-3"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Completed</span></td>
                </tr>
              ))}
              {done.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">No completed records</td></tr>}
            </tbody>
          </table>
        )}
      </div>

      {selectedEmp && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="text-lg font-bold text-gray-800">After Joining Checklist</h2>
              <button onClick={() => setSelectedEmp(null)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Employee ID</p>
                  <p className="font-semibold text-sm">{selectedEmp.joiningNo}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Name</p>
                  <p className="font-semibold text-sm">{selectedEmp.candidateName}</p>
                </div>
              </div>
              {TASKS.map(t => (
                <label key={t.key} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 cursor-pointer">
                  <input type="checkbox" checked={checks[t.key] || false} onChange={e => setChecks(c => ({ ...c, [t.key]: e.target.checked }))} className="w-4 h-4 text-indigo-600" />
                  <span className="text-sm text-gray-700">{t.label}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-3 p-5 border-t">
              <button onClick={() => setSelectedEmp(null)} className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50">Cancel</button>
              <button onClick={handleSubmit} className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">Mark Complete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AfterJoiningWork;
