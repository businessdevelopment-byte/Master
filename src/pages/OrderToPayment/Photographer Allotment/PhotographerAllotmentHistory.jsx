import React, { useMemo, useState } from 'react';
import { User, MapPin, Calendar, Camera, ChevronLeft, ChevronRight } from 'lucide-react';

const PhotographerAllotmentHistory = ({ filters }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  const assignMembers = ['Amit Kumar', 'Priya Singh', 'Rahul Sharma', 'Sneha Gupta', 'Vikram Patel', 'Neha Verma', 'Rohan Desai', 'Kavita Joshi', 'Suresh Menon', 'Pooja Reddy', 'Manish Iyer', 'Anjali Nair', 'Karan Malhotra', 'Divya Rao', 'Arjun Das'];

  const data = useMemo(() => Array.from({ length: 100 }).map((_, i) => {
    const globalIndex = i + 100; // Matches JOB-101 to JOB-200
    const memberName = assignMembers[globalIndex % assignMembers.length];
    return {
      id: `pa-h-${i}`,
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
      jobCity: globalIndex % 3 === 0 ? 'Goa' : (globalIndex % 3 === 1 ? 'Jaipur' : 'Varanasi'),
      jobSpecification: `Details for job ${globalIndex + 1}`,
      deliverables: `Video, Photos`,
      assignMemberName: memberName,
      venue: 'Grand Hyatt, Goa',
      confirmedDate: '11/05/2026',
      confirmationStatus: 'Yes',
      moodboardRequired: 'No',
      remarks: 'Ready for photographer allotment',
      photographerAvailable: 'Yes',
      photographerName: i % 2 === 0 ? 'John Doe' : 'Jane Smith',
      photographerContact: '9998887770',
      remarks2: 'Confirmed and assigned'
    };
  }), []);

  const filteredData = useMemo(() => {
    return data.filter(item => {
      const searchStr = `${item.jobId} ${item.client} ${item.photographerName} ${item.assignMemberName}`.toLowerCase();
      if (filters.searchQuery && !searchStr.includes(filters.searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [data, filters.searchQuery]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Mobile */}
      <div className="md:hidden flex flex-col gap-2 p-2 overflow-y-auto flex-1 bg-slate-50/50">
        {paginatedData.map((item) => (
          <div key={item.id} className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm space-y-3">
            <div className="flex justify-between items-start border-b border-slate-100 pb-2">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-500 mb-1">#{item.jobId}</span>
                <h3 className="text-slate-900 font-bold text-sm leading-tight">{item.client}</h3>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] text-slate-400">Photographer</span>
                <span className="text-[11px] font-bold text-sky-600">{item.photographerName}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
              <div className="flex items-center gap-1.5">
                <Camera size={12} className="text-slate-400" />
                <span className="truncate">{item.photographerAvailable === 'Yes' ? 'Available' : 'N/A'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar size={12} className="text-slate-400" />
                <span>{item.confirmedDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop */}
      <div className="hidden md:block overflow-x-auto overflow-y-auto flex-1 min-h-0 [&::-webkit-scrollbar]:hidden">
        <table className="w-full min-w-[max-content] relative">
          <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Id</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Project Id</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Client</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Genre</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Custom Id Name</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Custom Id</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Select Sales Executive</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Date</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Delivery Date (On/Before)</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Time</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC Name</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC Contact</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job City</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Specification / Instructions</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Deliverables</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Assign Member Name</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Venue</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Confirmed Date</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Mood board Required</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-sky-700 whitespace-nowrap">Existing Photographer Available</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-sky-700 whitespace-nowrap">Existing Photographer Name</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-sky-700 whitespace-nowrap">Existing Photographer Contact No.</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-sky-700 whitespace-nowrap">Remarks 2</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item) => (
              <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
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
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.jobCity}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap truncate max-w-[150px]">{item.jobSpecification}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap truncate max-w-[100px]">{item.deliverables}</td>
                <td className="px-4 py-3 text-center text-sm text-sky-700 font-bold whitespace-nowrap">{item.assignMemberName}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.venue}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.confirmedDate}</td>
                <td className="px-4 py-3 text-center text-[11px] font-bold text-slate-600 whitespace-nowrap">{item.moodboardRequired}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap font-bold">{item.photographerAvailable}</td>
                <td className="px-4 py-3 text-center text-sm text-sky-700 font-bold whitespace-nowrap">{item.photographerName}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.photographerContact}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-600 whitespace-nowrap">{item.remarks2}</td>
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
    </div>
  );
};

export default PhotographerAllotmentHistory;
