import React, { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { INDENTS } from '../../data/hrDummyData';

const Indent = () => {
  const [data, setData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ post: '', gender: 'Male', prefer: 'Fresher', numberOfPost: '', competitionDate: '', socialSite: 'LinkedIn' });

  useEffect(() => { setData(INDENTS); }, []);

  const handleSubmit = () => {
    const newIndent = {
      id: data.length + 1,
      timestamp: new Date().toISOString().split('T')[0],
      indentNumber: `IND${String(data.length + 1).padStart(3, '0')}`,
      post: form.post,
      gender: form.gender,
      prefer: form.prefer,
      noOfPost: Number(form.numberOfPost),
      completionDate: form.competitionDate,
      socialSite: form.socialSite,
      status: 'Open',
    };
    setData(prev => [newIndent, ...prev]);
    setShowModal(false);
    setForm({ post: '', gender: 'Male', prefer: 'Fresher', numberOfPost: '', competitionDate: '', socialSite: 'LinkedIn' });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Indent</h1>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
          <Plus size={16} /> Create Indent
        </button>
      </div>

      <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 text-sm text-indigo-700">
        Indent management allows you to create and track job requirements for various departments.
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              {['Indent Number', 'Post', 'Gender', 'Prefer', 'No. of Post', 'Completion Date', 'Social Site', 'Status'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map(e => (
              <tr key={e.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-indigo-600">{e.indentNumber}</td>
                <td className="px-4 py-3">{e.post}</td>
                <td className="px-4 py-3">{e.gender}</td>
                <td className="px-4 py-3">{e.prefer}</td>
                <td className="px-4 py-3 text-center">{e.noOfPost}</td>
                <td className="px-4 py-3">{e.completionDate}</td>
                <td className="px-4 py-3">{e.socialSite}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${e.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{e.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="text-lg font-bold text-gray-800">Create New Indent</h2>
              <button onClick={() => setShowModal(false)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Post</label>
                <input value={form.post} onChange={e => setForm(f => ({ ...f, post: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. Software Engineer" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Gender</label>
                  <select value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    {['Male', 'Female', 'Any'].map(v => <option key={v}>{v}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Prefer</label>
                  <select value={form.prefer} onChange={e => setForm(f => ({ ...f, prefer: e.target.value }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    {['Fresher', 'Experienced'].map(v => <option key={v}>{v}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Number Of Posts</label>
                  <input type="number" value={form.numberOfPost} onChange={e => setForm(f => ({ ...f, numberOfPost: e.target.value }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" min="1" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Competition Date</label>
                  <input type="date" value={form.competitionDate} onChange={e => setForm(f => ({ ...f, competitionDate: e.target.value }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Social Site</label>
                <select value={form.socialSite} onChange={e => setForm(f => ({ ...f, socialSite: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  {['LinkedIn', 'Naukri', 'Indeed', 'Shine', 'Campus'].map(v => <option key={v}>{v}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t">
              <button onClick={() => setShowModal(false)} className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">Cancel</button>
              <button onClick={handleSubmit} disabled={!form.post || !form.numberOfPost || !form.competitionDate}
                className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Indent;
