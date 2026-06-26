import React, { useState, useEffect } from 'react';
import { Plus, Search, Download, X } from 'lucide-react';
import { SALARY_DATA, EMPLOYEES } from '../../data/hrDummyData';

const Payroll = () => {
  const [tab, setTab] = useState('salary');
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [monthFilter, setMonthFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ employeeId: '', employeeName: '', year: '2026', month: 'June', basic: '', lta: '', bonus: '', otherAllowances: '', overtime: '', pf: '', loan: '', otherDeductions: '', status: 'Pending', payDate: '' });

  useEffect(() => { setData(SALARY_DATA); }, []);

  const handleEmployeeSelect = (name) => {
    const emp = EMPLOYEES.find(e => e.candidateName === name);
    setForm(f => ({ ...f, employeeName: name, employeeId: emp?.joiningNo || '', basic: emp?.salary || '' }));
  };

  const handleSubmit = () => {
    const basic = Number(form.basic), lta = Number(form.lta), bonus = Number(form.bonus);
    const otherAllow = Number(form.otherAllowances), overtime = Number(form.overtime);
    const pf = Number(form.pf), loan = Number(form.loan), otherDed = Number(form.otherDeductions);
    const gross = basic + lta + bonus + otherAllow + overtime;
    const totalDed = pf + loan + otherDed;
    const net = gross - totalDed;
    const newRow = { id: data.length + 1, timestamp: new Date().toISOString().split('T')[0], employeeId: form.employeeId, employeeName: form.employeeName, year: form.year, month: form.month, basicSalary: basic, lta, bonus, otherAllowances: otherAllow, overtime, gross, pf, loan, otherDeductions: otherDed, totalDeductions: totalDed, netSalary: net, status: form.status, payDate: form.payDate };
    setData(prev => [newRow, ...prev]);
    setShowModal(false);
  };

  const filtered = data.filter(e =>
    (e.employeeName?.toLowerCase().includes(search.toLowerCase()) || e.employeeId?.toLowerCase().includes(search.toLowerCase())) &&
    (monthFilter ? e.month === monthFilter : true)
  );

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Payroll</h1>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50"><Download size={16} /> Export</button>
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"><Plus size={16} /> New Payroll</button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input type="text" placeholder="Search employee..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <select value={monthFilter} onChange={e => setMonthFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="">All Months</option>
          {months.map(m => <option key={m}>{m}</option>)}
        </select>
      </div>

      <div className="flex gap-2">
        {['salary', 'payslips'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize ${tab === t ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {t === 'salary' ? 'Salary Sheet' : 'Payslips'}
          </button>
        ))}
      </div>

      {tab === 'salary' && (
        <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>{['Emp ID', 'Name', 'Year', 'Month', 'Basic', 'LTA', 'Bonus', 'Other Allow', 'Overtime', 'Gross', 'PF', 'Loan', 'Deductions', 'Total Ded', 'Net Salary', 'Status', 'Pay Date'].map(h => (
                <th key={h} className="px-3 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(e => (
                <tr key={e.id} className="hover:bg-gray-50">
                  <td className="px-3 py-3 font-medium text-indigo-600">{e.employeeId}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{e.employeeName}</td>
                  <td className="px-3 py-3">{e.year}</td>
                  <td className="px-3 py-3">{e.month}</td>
                  <td className="px-3 py-3">₹{e.basicSalary?.toLocaleString()}</td>
                  <td className="px-3 py-3">₹{e.lta?.toLocaleString()}</td>
                  <td className="px-3 py-3">₹{e.bonus?.toLocaleString()}</td>
                  <td className="px-3 py-3">₹{e.otherAllowances?.toLocaleString()}</td>
                  <td className="px-3 py-3">₹{e.overtime?.toLocaleString()}</td>
                  <td className="px-3 py-3 font-semibold">₹{e.gross?.toLocaleString()}</td>
                  <td className="px-3 py-3 text-red-600">₹{e.pf?.toLocaleString()}</td>
                  <td className="px-3 py-3 text-red-600">₹{e.loan?.toLocaleString()}</td>
                  <td className="px-3 py-3 text-red-600">₹{e.otherDeductions?.toLocaleString()}</td>
                  <td className="px-3 py-3 text-red-700 font-semibold">₹{e.totalDeductions?.toLocaleString()}</td>
                  <td className="px-3 py-3 text-green-700 font-bold">₹{e.netSalary?.toLocaleString()}</td>
                  <td className="px-3 py-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${e.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{e.status}</span></td>
                  <td className="px-3 py-3">{e.payDate || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'payslips' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filtered.slice(0, 6).map(e => (
            <div key={e.id} className="bg-white rounded-xl border shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-800">{e.employeeName}</p>
                  <p className="text-xs text-gray-500">{e.employeeId} • {e.month} {e.year}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${e.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{e.status}</span>
              </div>
              <div className="border-t pt-3 space-y-1 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Net Salary</span><span className="font-bold text-green-700">₹{e.netSalary?.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Total Deductions</span><span className="text-red-600">₹{e.totalDeductions?.toLocaleString()}</span></div>
              </div>
              <button className="mt-3 w-full flex items-center justify-center gap-2 border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg text-xs hover:bg-gray-50">
                <Download size={12} /> Download Payslip
              </button>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-2xl max-h-screen overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b sticky top-0 bg-white">
              <h2 className="text-lg font-bold text-gray-800">New Payroll Entry</h2>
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
                {[['year', 'Year', 'text'], ['month', 'Month', 'text'], ['basic', 'Basic Salary', 'number'], ['lta', 'LTA', 'number'], ['bonus', 'Bonus', 'number'], ['otherAllowances', 'Other Allowances', 'number'], ['overtime', 'Overtime', 'number'], ['pf', 'PF', 'number'], ['loan', 'Loan', 'number'], ['otherDeductions', 'Other Deductions', 'number']].map(([key, label, type]) => (
                  <div key={key}>
                    <label className="text-sm font-medium text-gray-700 block mb-1">{label}</label>
                    <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                ))}
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Status</label>
                  <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>Pending</option><option>Paid</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Pay Date</label>
                  <input type="date" value={form.payDate} onChange={e => setForm(f => ({ ...f, payDate: e.target.value }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t">
              <button onClick={() => setShowModal(false)} className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50">Cancel</button>
              <button onClick={handleSubmit} disabled={!form.employeeName || !form.basic}
                className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payroll;
