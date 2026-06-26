import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { EMPLOYEES, LEAVING_EMPLOYEES } from '../../data/hrDummyData';

const Employee = () => {
  const [tab, setTab] = useState('joining');
  const [search, setSearch] = useState('');
  const [joiningData, setJoiningData] = useState([]);
  const [leavingData, setLeavingData] = useState([]);

  useEffect(() => {
    setJoiningData(EMPLOYEES);
    setLeavingData(LEAVING_EMPLOYEES);
  }, []);

  const filteredJoining = joiningData.filter(e =>
    e.candidateName?.toLowerCase().includes(search.toLowerCase()) ||
    e.joiningNo?.toLowerCase().includes(search.toLowerCase()) ||
    e.designation?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredLeaving = leavingData.filter(e =>
    e.name?.toLowerCase().includes(search.toLowerCase()) ||
    e.employeeId?.toLowerCase().includes(search.toLowerCase()) ||
    e.designation?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-800">Employee</h1>

      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        />
      </div>

      <div className="flex gap-2">
        {['joining', 'leaving'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize ${tab === t ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        {tab === 'joining' ? (
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                {['Employee ID', 'Name', 'Date Of Joining', 'Mobile Number', 'Father Name', 'Work Location', 'Designation', 'Salary'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredJoining.map(e => (
                <tr key={e.joiningNo} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-indigo-600">{e.joiningNo}</td>
                  <td className="px-4 py-3">{e.candidateName}</td>
                  <td className="px-4 py-3">{e.dateOfJoining}</td>
                  <td className="px-4 py-3">{e.mobileNo}</td>
                  <td className="px-4 py-3">{e.fatherName}</td>
                  <td className="px-4 py-3">{e.joiningPlace}</td>
                  <td className="px-4 py-3">{e.designation}</td>
                  <td className="px-4 py-3">₹{Number(e.salary).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                {['Employee ID', 'Name', 'Date Of Joining', 'Date Of Leaving', 'Mobile Number', 'Father Name', 'Work Location', 'Designation', 'Salary', 'Reason Of Leaving'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredLeaving.map(e => (
                <tr key={e.employeeId} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-indigo-600">{e.employeeId}</td>
                  <td className="px-4 py-3">{e.name}</td>
                  <td className="px-4 py-3">{e.dateOfJoining}</td>
                  <td className="px-4 py-3 text-red-600">{e.dateOfLeaving}</td>
                  <td className="px-4 py-3">{e.mobileNo}</td>
                  <td className="px-4 py-3">{e.fatherName}</td>
                  <td className="px-4 py-3">{e.workingLocation}</td>
                  <td className="px-4 py-3">{e.designation}</td>
                  <td className="px-4 py-3">₹{Number(e.salary).toLocaleString()}</td>
                  <td className="px-4 py-3 text-red-500">{e.reasonOfLeaving}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Employee;
