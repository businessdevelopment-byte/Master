import React, { useState, useMemo } from 'react';
import { MapPin, Calendar, Coins, ChevronLeft, ChevronRight } from 'lucide-react';
import Tokenform from './Tokenform';

const TokenPending = ({ filters }) => {
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  const data = useMemo(() => Array.from({ length: 35 }).map((_, i) => {
    const globalIndex = i + 400; 
    return {
      id: `tp-p-${i}`,
      jobId: `JOB-${String(globalIndex + 1).padStart(3, '0')}`,
      projectId: `PID-${String(Math.floor(globalIndex / 2) + 1).padStart(3, '0')}`,
      client: `Client ${globalIndex + 1}`,
      jobGenre: globalIndex % 2 === 0 ? 'Wedding' : 'Pre-Wedding',
      customIdName: `Booking Id`,
      customId: `FB-26-${1000 + globalIndex}`,
      salesExecutive: globalIndex % 2 === 0 ? 'Shubham Choubey' : 'Vaibhavi Agrahari',
      jobDate: `25/05/2026`,
      deliveryDate: `05/06/2026`,
      jobTime: `09:00 AM`,
      pocName: 'POC Name',
      pocContact: '9876543210',
      jobCity: 'Mumbai',
      jobSpecification: `Detailed instructions for token ${globalIndex + 1}`,
      confirmedDate: '26/05/2026',
      confirmationStatus: 'Yes',
      approvedPhotographerName: 'Rahul Photog',
      contactNumber: '9000000011',
      assistantPhotographer: 'Arjun Das',
      videographerAssigned: 'Karan Singh',
      equipmentRequired: 'Sony A7RIV, G-Master Lenses, Gimbal',
      photographyCost: '35000',
      allotmentConfirmationStatus: 'Confirmed',
      allotmentRemarks: 'Briefing done'
    };
  }), []);

  const filteredData = useMemo(() => {
    return data.filter(item => {
      const searchStr = `${item.jobId} ${item.client} ${item.approvedPhotographerName}`.toLowerCase();
      if (filters.searchQuery && !searchStr.includes(filters.searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [data, filters.searchQuery]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Mobile Card View */}
      <div className="md:hidden flex flex-col gap-2 p-2 overflow-y-auto flex-1 bg-slate-50/50">
        {paginatedData.map((item) => (
          <div key={item.id} className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm space-y-3">
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-sky-600 mb-1">#{item.jobId}</span>
                <h3 className="text-slate-900 font-bold text-sm">{item.client}</h3>
              </div>
              <button onClick={() => handleOpenForm(item)} className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-sm flex items-center gap-1.5">
                <Coins size={12} /> Make Token
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 border-t pt-2">
              <div className="flex items-center gap-1.5"><MapPin size={12} className="text-slate-400" /><span className="truncate">{item.jobCity}</span></div>
              <div className="flex items-center gap-1.5"><Calendar size={12} className="text-slate-400" /><span>{item.jobDate}</span></div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto overflow-y-auto flex-1 min-h-0 custom-scrollbar">
        <table className="w-full min-w-[max-content] relative text-center">
          <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Action</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Job Id</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Project Id</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Client</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Job Genre</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Custom Id Name</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Custom Id</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Select Sales Executive</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Job Date</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Delivery Date (On/Before)</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Job Time</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">POC Name</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">POC Contact</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Job City</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Job Specification / Instructions</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Confirmed Date</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Confirmation Status</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Approved Photographer Name</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Contact Number</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Assistant Photographer</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Videographer Assigned</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Equipment Required</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Photography Cost</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Allotment Confirmation Status</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Allotment Remarks</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item) => (
              <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 whitespace-nowrap">
                  <button onClick={() => handleOpenForm(item)} className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-sm active:scale-95 transition-all flex items-center justify-center gap-1.5 mx-auto">
                    <Coins size={14} /> Make Token
                  </button>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900 font-bold whitespace-nowrap">{item.jobId}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.projectId}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap font-medium">{item.client}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.jobGenre}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.customIdName}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.customId}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.salesExecutive}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.jobDate}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.deliveryDate}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.jobTime}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap font-medium">{item.pocName}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.pocContact}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.jobCity}</td>
                <td className="px-4 py-3 text-sm text-gray-500 max-w-xs truncate">{item.jobSpecification}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.confirmedDate}</td>
                <td className="px-4 py-3 text-sm text-green-700 font-bold whitespace-nowrap">{item.confirmationStatus}</td>
                <td className="px-4 py-3 text-sm text-sky-700 font-bold whitespace-nowrap">{item.approvedPhotographerName}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.contactNumber}</td>
                <td className="px-4 py-3 text-sm text-sky-600 font-medium whitespace-nowrap">{item.assistantPhotographer}</td>
                <td className="px-4 py-3 text-sm text-sky-600 font-medium whitespace-nowrap">{item.videographerAssigned}</td>
                <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate">{item.equipmentRequired}</td>
                <td className="px-4 py-3 text-sm font-bold text-emerald-600 whitespace-nowrap">₹{item.photographyCost}</td>
                <td className="px-4 py-3 text-sm text-sky-700 font-bold whitespace-nowrap">{item.allotmentConfirmationStatus}</td>
                <td className="px-4 py-3 text-sm text-gray-500 max-w-xs truncate">{item.allotmentRemarks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Pagination */}
      <div className="px-4 py-2 border-t border-gray-200 bg-gray-50 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-gray-600">
          <select value={itemsPerPage} onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }} className="border border-gray-300 rounded-md px-1 py-1 text-xs bg-white">
            {[10, 15, 20, 50, 100].map(v => <option key={v} value={v}>{v}</option>)}
          </select>
          <span className="text-xs font-medium">{filteredData.length > 0 ? ((currentPage - 1) * itemsPerPage) + 1 : 0}-{Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length}</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-1 border rounded-md disabled:opacity-50 text-sky-600 hover:bg-white transition-colors"><ChevronLeft size={16}/></button>
          <span className="text-xs font-medium">Pg {currentPage}/{totalPages || 1}</span>
          <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-1 border rounded-md disabled:opacity-50 text-sky-600 hover:bg-white transition-colors"><ChevronRight size={16}/></button>
        </div>
      </div>

      <Tokenform isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} />
    </div>
  );
};

export default TokenPending;
