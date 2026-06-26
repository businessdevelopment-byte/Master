import React, { useState, useEffect } from 'react';
import { Search, Plus, X } from 'lucide-react';
import { INDENTS, ENQUIRIES } from '../../data/hrDummyData';

const FindEnquiry = () => {
  const [tab, setTab] = useState('pending');
  const [search, setSearch] = useState('');
  const [indents, setIndents] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [selectedIndent, setSelectedIndent] = useState(null);
  const [form, setForm] = useState({ candidateName: '', candidateDOB: '', candidatePhone: '', candidateEmail: '', previousCompany: '', jobExperience: '', previousPosition: '', maritalStatus: 'Single', presentAddress: '', aadharNo: '', status: 'Pending' });

  useEffect(() => {
    setIndents(INDENTS.filter(i => i.status === 'Open'));
    setEnquiries(ENQUIRIES);
  }, []);

  const handleSubmit = () => {
    const newEnq = {
      id: enquiries.length + 1,
      indentNo: selectedIndent.indentNumber,
      candidateEnquiryNo: `ENQ${String(enquiries.length + 1).padStart(3, '0')}`,
      applyingForPost: selectedIndent.post,
      ...form,
    };
    setEnquiries(prev => [newEnq, ...prev]);
    setSelectedIndent(null);
    setForm({ candidateName: '', candidateDOB: '', candidatePhone: '', candidateEmail: '', previousCompany: '', jobExperience: '', previousPosition: '', maritalStatus: 'Single', presentAddress: '', aadharNo: '', status: 'Pending' });
  };

  const filteredIndents = indents.filter(i => i.post?.toLowerCase().includes(search.toLowerCase()) || i.indentNumber?.toLowerCase().includes(search.toLowerCase()));
  const filteredEnquiries = enquiries.filter(e => e.candidateName?.toLowerCase().includes(search.toLowerCase()) || e.candidateEnquiryNo?.toLowerCase().includes(search.toLowerCase()));

  const statusBadge = (s) => {
    if (s === 'Selected') return 'bg-green-100 text-green-700';
    if (s === 'Shortlisted') return 'bg-blue-100 text-blue-700';
    return 'bg-yellow-100 text-yellow-700';
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-800">Find Enquiry</h1>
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
              <tr>{['Action', 'Indent No.', 'Post', 'Gender', 'Prefer', 'No. Of Posts', 'Competition Date'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredIndents.map(i => (
                <tr key={i.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <button onClick={() => setSelectedIndent(i)} className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-indigo-700">Add Enquiry</button>
                  </td>
                  <td className="px-4 py-3 font-medium text-indigo-600">{i.indentNumber}</td>
                  <td className="px-4 py-3">{i.post}</td>
                  <td className="px-4 py-3">{i.gender}</td>
                  <td className="px-4 py-3">{i.prefer}</td>
                  <td className="px-4 py-3 text-center">{i.noOfPost}</td>
                  <td className="px-4 py-3">{i.completionDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>{['Indent No.', 'Enquiry No.', 'Post', 'Candidate Name', 'Phone', 'Email', 'Experience', 'Status'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredEnquiries.map(e => (
                <tr key={e.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-indigo-600">{e.indentNo}</td>
                  <td className="px-4 py-3 font-medium">{e.candidateEnquiryNo}</td>
                  <td className="px-4 py-3">{e.applyingForPost}</td>
                  <td className="px-4 py-3">{e.candidateName}</td>
                  <td className="px-4 py-3">{e.candidatePhone}</td>
                  <td className="px-4 py-3">{e.candidateEmail}</td>
                  <td className="px-4 py-3">{e.jobExperience}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusBadge(e.status)}`}>{e.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedIndent && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-2xl max-h-screen overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b sticky top-0 bg-white">
              <h2 className="text-lg font-bold">Add Enquiry — {selectedIndent.post}</h2>
              <button onClick={() => setSelectedIndent(null)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-lg p-3"><p className="text-xs text-gray-500">Indent No.</p><p className="font-semibold text-sm">{selectedIndent.indentNumber}</p></div>
                <div className="bg-gray-50 rounded-lg p-3"><p className="text-xs text-gray-500">Post</p><p className="font-semibold text-sm">{selectedIndent.post}</p></div>
              </div>
              {[['candidateName', 'Candidate Name'], ['candidateDOB', 'Date of Birth'], ['candidatePhone', 'Phone'], ['candidateEmail', 'Email'], ['previousCompany', 'Previous Company'], ['jobExperience', 'Experience'], ['previousPosition', 'Previous Position'], ['presentAddress', 'Present Address'], ['aadharNo', 'Aadhar No.']].map(([key, label]) => (
                <div key={key}>
                  <label className="text-sm font-medium text-gray-700 block mb-1">{label}</label>
                  <input value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              ))}
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Marital Status</label>
                <select value={form.maritalStatus} onChange={e => setForm(f => ({ ...f, maritalStatus: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>Single</option><option>Married</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Status</label>
                <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>Pending</option><option>Shortlisted</option><option>Selected</option><option>Rejected</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t">
              <button onClick={() => setSelectedIndent(null)} className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50">Cancel</button>
              <button onClick={handleSubmit} disabled={!form.candidateName || !form.candidatePhone}
                className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FindEnquiry;
