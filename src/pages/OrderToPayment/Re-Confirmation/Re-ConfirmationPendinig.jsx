import React, { useState, useMemo } from 'react';
import { Search, MapPin, User, Calendar, MessageSquare, ClipboardCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import ReConfirmationform from './Re-Confirmationform';

const ReConfirmationPendinig = ({ filters }) => {
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  const assignMembers = ['Amit Kumar', 'Priya Singh', 'Rahul Sharma', 'Sneha Gupta', 'Vikram Patel', 'Neha Verma', 'Rohan Desai', 'Kavita Joshi', 'Suresh Menon', 'Pooja Reddy', 'Manish Iyer', 'Anjali Nair', 'Karan Malhotra', 'Divya Rao', 'Arjun Das'];

  // Data flow: "Show Member Assign history rows in this page pending section"
  // Rows 11-20 from the total sequence (matching JOB-011 to JOB-020)
  const data = useMemo(() => Array.from({ length: 10 }).map((_, i) => {
    const globalIndex = i + 10;
    const memberName = assignMembers[globalIndex % assignMembers.length];
    return {
      id: `rc-p-${i}`,
      jobId: `JOB-${String(globalIndex + 1).padStart(3, '0')}`,
      projectId: `PID-${String(Math.floor(globalIndex / 2) + 1).padStart(3, '0')}`,
      client: `Client ${globalIndex + 1}`,
      jobGenre: globalIndex % 2 === 0 ? 'Wedding' : 'Pre-Wedding',
      customIdName: `Booking Id`,
      customId: `FB-26-${1000 + globalIndex}`,
      salesExecutive: globalIndex % 2 === 0 ? 'Shubham Choubey' : 'Vaibhavi Agrahari',
      jobDate: `10/05/2026`,
      deliveryDate: `20/05/2026`,
      jobTime: `10:00 AM`,
      pocName: 'Amrit Kaushal',
      pocContact: '7004600473',
      pocWhatsapp: '7004600473',
      jobCity: globalIndex % 3 === 0 ? 'Goa' : (globalIndex % 3 === 1 ? 'Jaipur' : 'Varanasi'),
      jobShootAddress: `Address ${globalIndex + 1}`,
      jobSpecification: `Details for job ${globalIndex + 1}`,
      deliverables: `Video, Photos`,
      assignMemberName: memberName
    };
  }), []);

  const filteredData = useMemo(() => {
    return data.filter(item => {
      const searchStr = `${item.jobId} ${item.projectId} ${item.client} ${item.pocName} ${item.assignMemberName}`.toLowerCase();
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
      {/* Mobile View - Enhanced OrderToPayment Style */}
      <div className="md:hidden flex flex-col gap-2 p-2 overflow-y-auto flex-1 bg-slate-50/50 pb-2">
        {paginatedData.map((item) => (
          <div 
            key={item.id} 
            onClick={() => handleOpenForm(item)}
            className="bg-white rounded-lg border border-sky-50 shadow-[0_2px_10px_-4px_rgba(79,70,229,0.1)] p-1.5 relative flex flex-col gap-1 transition-all active:scale-[0.98]"
          >
            <div className="flex justify-between items-center mb-0">
              <div className="flex items-center gap-1.5">
                <div className="flex flex-col">
                  <span className="text-[8px] font-medium text-gray-400 uppercase tracking-widest block leading-none mb-0.5">{item.jobId}</span>
                  <h3 className="font-bold text-gray-900 text-[11px] uppercase tracking-tight leading-none mt-[2px]">
                    {item.client}
                  </h3>
                </div>
              </div>
              <div className="flex flex-col items-end gap-[1px]">
                <div className="bg-sky-100/80 text-sky-700 px-1 py-[1px] rounded text-[7px] font-bold tracking-widest uppercase leading-none">
                  {item.jobGenre}
                </div>
                <div className="text-sky-500 mt-1">
                  <ClipboardCheck size={12} />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-slate-50 to-indigo-50/30 rounded p-1.5 border border-slate-100">
              <div className="flex items-center gap-1 mb-0.5 border-b border-slate-200/60 pb-0.5">
                <Calendar size={9} className="text-sky-400" />
                <span className="text-[9px] font-medium text-slate-700 tracking-tight leading-none mt-[1px]">{item.jobDate}</span>
                <span className="text-[8px] text-slate-400 font-medium ml-auto tracking-wider leading-none mt-[1px]">PID: {item.projectId}</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <div className="flex items-center gap-1">
                  <User size={9} className="text-sky-400" />
                  <span className="text-slate-700 text-[9px] font-medium truncate max-w-[100px]">{item.assignMemberName}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={9} className="text-sky-400" />
                  <span className="text-slate-700 text-[9px] font-medium truncate max-w-[80px]">{item.jobCity}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto overflow-y-auto flex-1 min-h-0 [&::-webkit-scrollbar]:hidden">
        <table className="w-full min-w-[max-content] relative">
          <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Action</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">jobId</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">projectId</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Client</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Genre</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Custom Id Name</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Custom Id</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Sales Executive</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Date</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Delivery Date</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Time</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC Name</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC Contact</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC WhatsApp</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job City</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Shoot Address</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Specification</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Deliverables</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Assign Member Name</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item) => (
              <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-center whitespace-nowrap">
                  <button 
                    onClick={() => handleOpenForm(item)}
                    className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-sm active:scale-95 transition-all flex items-center justify-center gap-1.5 mx-auto"
                  >
                    <ClipboardCheck size={14} />
                    Re-Confirmation
                  </button>
                </td>
                <td className="px-4 py-3 text-center text-sm text-gray-900 font-bold whitespace-nowrap">{item.jobId}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.projectId}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap font-medium">{item.client}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.jobGenre}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.customIdName}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.customId}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.salesExecutive}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.jobDate}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.deliveryDate}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.jobTime}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap font-medium">{item.pocName}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.pocContact}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.pocWhatsapp}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.jobCity}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap truncate max-w-[150px]">{item.jobShootAddress}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap truncate max-w-[150px]">{item.jobSpecification}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap truncate max-w-[100px]">{item.deliverables}</td>
                <td className="px-4 py-3 text-center text-sm text-sky-700 font-bold whitespace-nowrap">{item.assignMemberName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer & Pagination Controls */}
      <div className="px-2 md:px-4 py-2 border-t border-gray-200 bg-gray-50 flex flex-col lg:flex-row items-center justify-between gap-2 lg:gap-4 rounded-b-lg pb-2 md:pb-3">
        <div className="flex w-full lg:w-auto justify-between items-center order-3 lg:order-1 gap-2">
          <div className="text-[10px] md:text-sm text-gray-600 flex items-center gap-1.5 md:gap-2 flex-shrink-0">
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded-md px-1 flex-shrink-0 md:px-2 py-1 focus:outline-none focus:border-sky-500 bg-white font-medium text-[10px] md:text-sm shadow-sm"
            >
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <span className="text-[10px] md:text-sm text-gray-500 whitespace-nowrap ml-1 font-medium">
              {filteredData.length > 0 ? ((currentPage - 1) * itemsPerPage) + 1 : 0}-{Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length}
            </span>
          </div>

          <div className="flex gap-1.5 md:gap-2 justify-end items-center flex-shrink-0 text-gray-700">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 md:px-2 md:py-1 border border-gray-300 rounded-md bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition shadow-sm flex items-center justify-center text-sky-600"
              title="Previous Page"
            >
              <ChevronLeft size={16} strokeWidth={2.5} />
            </button>
            <div className="flex items-center text-[10px] md:text-sm font-medium whitespace-nowrap text-gray-500">
              Pg {currentPage}/{totalPages || 1}
            </div>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-1 md:px-2 md:py-1 border border-gray-300 rounded-md bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition shadow-sm flex items-center justify-center text-sky-600"
              title="Next Page"
            >
              <ChevronRight size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Form Modal */}
      <ReConfirmationform 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        rowData={selectedRow} 
      />
    </div>
  );
};

export default ReConfirmationPendinig;
