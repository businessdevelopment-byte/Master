import React, { useState } from 'react';
import { MIS_REPORT_DATA } from '../../data/hrDummyData';

const badgeColor = (val) => {
  if (val >= 90) return 'bg-green-100 text-green-700';
  if (val >= 75) return 'bg-yellow-100 text-yellow-700';
  if (val >= 60) return 'bg-orange-100 text-orange-700';
  return 'bg-red-100 text-red-700';
};

const MisReport = () => {
  const [search, setSearch] = useState('');

  const filtered = MIS_REPORT_DATA.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">MIS Report</h1>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">Export</button>
      </div>

      <input type="text" placeholder="Search by name or department..." value={search} onChange={e => setSearch(e.target.value)}
        className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />

      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              {['NAME', 'DATE START', 'DATE END', 'TARGET', 'ACTUAL WORK DONE', '% WORK DONE', '% WORK DONE ON TIME', 'TOTAL WORK DONE', 'WEEK PENDING'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(e => (
              <tr key={e.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">{e.avatar}</div>
                    <div>
                      <p className="font-medium text-gray-800">{e.name}</p>
                      <p className="text-xs text-gray-500">{e.department}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{e.dateStart}</td>
                <td className="px-4 py-3 whitespace-nowrap">{e.dateEnd}</td>
                <td className="px-4 py-3 text-center font-semibold">{e.target}</td>
                <td className="px-4 py-3 text-center">{e.actualWorkDone}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${e.workDone}%` }} />
                    </div>
                    <span className="text-xs font-medium w-10 text-right">{e.workDone}%</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: `${e.workDoneOnTime}%` }} />
                    </div>
                    <span className="text-xs font-medium w-10 text-right">{e.workDoneOnTime}%</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${badgeColor(e.totalWorkDone)}`}>{e.totalWorkDone}%</span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${e.weekPending === 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{e.weekPending}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MisReport;
