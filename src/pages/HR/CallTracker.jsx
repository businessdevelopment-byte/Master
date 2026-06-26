import React, { useState, useEffect } from 'react';
import { Search, X, Phone } from 'lucide-react';
import { ENQUIRIES, FOLLOW_UPS } from '../../data/hrDummyData';

const CallTracker = () => {
  const [tab, setTab] = useState('pending');
  const [search, setSearch] = useState('');
  const [enquiries, setEnquiries] = useState([]);
  const [followUps, setFollowUps] = useState([]);
  const [selectedEnq, setSelectedEnq] = useState(null);
  const [form, setForm] = useState({ candidateSays: '', status: 'Interested', nextDate: '' });

  useEffect(() => {
    setEnquiries(ENQUIRIES);
    setFollowUps(FOLLOW_UPS);
  }, []);

  const handleSubmit = () => {
    const newFollowUp = {
      timestamp: new Date().toLocaleString(),
      enquiryNo: selectedEnq.candidateEnquiryNo,
      status: form.status,
      candidateSays: form.candidateSays,
      nextDate: form.nextDate,
    };
    setFollowUps(prev => [newFollowUp, ...prev]);
    setSelectedEnq(null);
    setForm({ candidateSays: '', status: 'Interested', nextDate: '' });
  };

  const filteredEnq = enquiries.filter(e =>
    e.candidateName?.toLowerCase().includes(search.toLowerCase()) || e.candidateEnquiryNo?.toLowerCase().includes(search.toLowerCase())
  );
  const filteredFollowUps = followUps.filter(f =>
    f.enquiryNo?.toLowerCase().includes(search.toLowerCase()) || f.status?.toLowerCase().includes(search.toLowerCase())
  );

  const statusBadge = (s) => {
    if (s === 'Joined') return 'bg-green-100 text-green-700';
    if (s === 'Not Interested') return 'bg-red-100 text-red-700';
    return 'bg-blue-100 text-blue-700';
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-800">Call Tracker</h1>
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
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
              <tr>{['Action', 'Indent No.', 'Enquiry No.', 'Post', 'Candidate Name', 'Phone', 'Email', 'Experience'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredEnq.map(e => (
                <tr key={e.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <button onClick={() => setSelectedEnq(e)} className="flex items-center gap-1 bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-indigo-700">
                      <Phone size={12} /> Call
                    </button>
                  </td>
                  <td className="px-4 py-3 font-medium text-indigo-600">{e.indentNo}</td>
                  <td className="px-4 py-3">{e.candidateEnquiryNo}</td>
                  <td className="px-4 py-3">{e.applyingForPost}</td>
                  <td className="px-4 py-3">{e.candidateName}</td>
                  <td className="px-4 py-3">{e.candidatePhone}</td>
                  <td className="px-4 py-3">{e.candidateEmail}</td>
                  <td className="px-4 py-3">{e.jobExperience}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>{['Enquiry No.', 'Status', 'Candidate Says', 'Next Date', 'Timestamp'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredFollowUps.map((f, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-indigo-600">{f.enquiryNo}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusBadge(f.status)}`}>{f.status}</span></td>
                  <td className="px-4 py-3">{f.candidateSays}</td>
                  <td className="px-4 py-3">{f.nextDate || '—'}</td>
                  <td className="px-4 py-3 text-gray-500">{f.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedEnq && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="text-lg font-bold">Call — {selectedEnq.candidateName}</h2>
              <button onClick={() => setSelectedEnq(null)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-gray-50 rounded-lg p-3 grid grid-cols-2 gap-2 text-sm">
                <div><p className="text-xs text-gray-500">Enquiry No.</p><p className="font-semibold">{selectedEnq.candidateEnquiryNo}</p></div>
                <div><p className="text-xs text-gray-500">Post</p><p className="font-semibold">{selectedEnq.applyingForPost}</p></div>
                <div><p className="text-xs text-gray-500">Phone</p><p className="font-semibold">{selectedEnq.candidatePhone}</p></div>
                <div><p className="text-xs text-gray-500">Experience</p><p className="font-semibold">{selectedEnq.jobExperience}</p></div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Status</label>
                <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  {['Interested', 'Not Interested', 'Joined', 'Call Back Later'].map(v => <option key={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Candidate Says</label>
                <textarea value={form.candidateSays} onChange={e => setForm(f => ({ ...f, candidateSays: e.target.value }))} rows={3}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="What the candidate said..." />
              </div>
              {form.status === 'Call Back Later' && (
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Next Call Date</label>
                  <input type="date" value={form.nextDate} onChange={e => setForm(f => ({ ...f, nextDate: e.target.value }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              )}
            </div>
            <div className="flex gap-3 p-5 border-t">
              <button onClick={() => setSelectedEnq(null)} className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50">Cancel</button>
              <button onClick={handleSubmit} disabled={!form.candidateSays}
                className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CallTracker;
