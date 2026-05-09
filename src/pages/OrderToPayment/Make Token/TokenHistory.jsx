import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const TokenHistory = ({ filters }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  const data = useMemo(() => Array.from({ length: 45 }).map((_, i) => {
    const globalIndex = i + 450; 
    return {
      id: `tp-h-${i}`,
      jobId: `JOB-${String(globalIndex + 1).padStart(3, '0')}`,
      projectId: `PID-${String(Math.floor(globalIndex / 2) + 1).padStart(3, '0')}`,
      client: `Client ${globalIndex + 1}`,
      jobGenre: globalIndex % 2 === 0 ? 'Wedding' : 'Pre-Wedding',
      customIdName: `Booking Id`,
      customId: `FB-26-${1000 + globalIndex}`,
      salesExecutive: globalIndex % 2 === 0 ? 'Shubham Choubey' : 'Vaibhavi Agrahari',
      deliveryDate: `10/06/2026`,
      pocName: 'POC Name',
      pocContact: '9876543210',
      confirmedDate: '01/06/2026',
      confirmationStatus: 'Yes',
      approvedPhotographerName: 'Rahul Photog',
      contactNumber: '9000000011',
      assistantPhotographer: 'Arjun Das',
      videographerAssigned: 'Karan Singh',
      equipmentRequired: 'Sony A7RIV, G-Master Lenses, Gimbal',
      photographyCost: '35000',
      tokenAmount: '5000',
      paymentMode: 'UPI',
      paymentPaidDate: '02/06/2026',
      receiptNumber: `REC-${1000 + globalIndex}`,
      paymentRemarks: 'Token paid via GPay',
      paymentScreenshot: 'View Screenshot',
      paymentAgain: 'No',
      remarks: 'All good'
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

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-x-auto overflow-y-auto min-h-0 custom-scrollbar">
        <table className="w-full min-w-[max-content] relative text-center">
          <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Job Id</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Project Id</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Client</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Job Genre</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Custom Id Name</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Custom Id</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Select Sales Executive</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Delivery Date (On/Before)</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">POC Name</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">POC Contact</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Confirmed Date</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Confirmation Status</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Approved Photographer Name</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Contact Number</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Assistant Photographer</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Videographer Assigned</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Equipment Required</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Photography Cost</th>
              <th className="px-4 py-3 text-sm font-semibold text-emerald-700 whitespace-nowrap">Token Amount</th>
              <th className="px-4 py-3 text-sm font-semibold text-emerald-700 whitespace-nowrap">Payment Mode</th>
              <th className="px-4 py-3 text-sm font-semibold text-emerald-700 whitespace-nowrap">Payment Paid Date</th>
              <th className="px-4 py-3 text-sm font-semibold text-emerald-700 whitespace-nowrap">Receipt Number</th>
              <th className="px-4 py-3 text-sm font-semibold text-emerald-700 whitespace-nowrap">Payment Remarks</th>
              <th className="px-4 py-3 text-sm font-semibold text-emerald-700 whitespace-nowrap">Payment Screenshot</th>
              <th className="px-4 py-3 text-sm font-semibold text-emerald-700 whitespace-nowrap">Payment Again</th>
              <th className="px-4 py-3 text-sm font-semibold text-emerald-700 whitespace-nowrap">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item) => (
              <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm text-gray-900 font-bold whitespace-nowrap">{item.jobId}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.projectId}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap font-medium">{item.client}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.jobGenre}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.customIdName}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.customId}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.salesExecutive}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.deliveryDate}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap font-medium">{item.pocName}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.pocContact}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.confirmedDate}</td>
                <td className="px-4 py-3 text-sm text-green-700 font-bold whitespace-nowrap">{item.confirmationStatus}</td>
                <td className="px-4 py-3 text-sm text-sky-700 font-bold whitespace-nowrap">{item.approvedPhotographerName}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.contactNumber}</td>
                <td className="px-4 py-3 text-sm text-sky-600 font-medium whitespace-nowrap">{item.assistantPhotographer}</td>
                <td className="px-4 py-3 text-sm text-sky-600 font-medium whitespace-nowrap">{item.videographerAssigned}</td>
                <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate">{item.equipmentRequired}</td>
                <td className="px-4 py-3 text-sm font-bold text-slate-700 whitespace-nowrap">₹{item.photographyCost}</td>
                <td className="px-4 py-3 text-sm font-bold text-emerald-600 whitespace-nowrap">₹{item.tokenAmount}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.paymentMode}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.paymentPaidDate}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.receiptNumber}</td>
                <td className="px-4 py-3 text-sm text-gray-500 max-w-xs truncate">{item.paymentRemarks}</td>
                <td className="px-4 py-3 text-sm text-sky-600 font-medium whitespace-nowrap">
                  <button className="flex items-center gap-1 mx-auto hover:underline">
                    <ExternalLink size={12} /> View
                  </button>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{item.paymentAgain}</td>
                <td className="px-4 py-3 text-sm text-gray-500 max-w-xs truncate">{item.remarks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-4 py-2 border-t border-gray-200 bg-gray-50 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <select value={itemsPerPage} onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }} className="border rounded-md px-1 py-1 text-xs bg-white">
            {[10, 15, 20, 50, 100].map(v => <option key={v} value={v}>{v}</option>)}
          </select>
          <span className="text-xs text-gray-500 font-medium">{filteredData.length > 0 ? ((currentPage - 1) * itemsPerPage) + 1 : 0}-{Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length}</span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-1 border rounded-md disabled:opacity-50 text-sky-600 hover:bg-white transition-colors"><ChevronLeft size={16}/></button>
          <span className="text-xs font-medium">Pg {currentPage}/{totalPages || 1}</span>
          <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-1 border rounded-md disabled:opacity-50 text-sky-600 hover:bg-white transition-colors"><ChevronRight size={16}/></button>
        </div>
      </div>
    </div>
  );
};

export default TokenHistory;
