import React, { useState, useEffect } from 'react';
import { Search, Filter, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import SearchableSelect from '../../../components/common/SearchableSelect';

const dummyPocs = [
  { name: 'Amrit Kaushal', phone: '7004600473' },
  { name: 'Tanushree Saha', phone: '9876543210' },
  { name: 'Saumya', phone: '7008753763' },
  { name: 'Praneeth', phone: '9121018642' },
  { name: 'Chaman Goyal', phone: '7077378777' },
  { name: 'Maha', phone: '9876543211' }
];

const dummyData = Array.from({ length: 50 }).map((_, i) => {
  const poc = dummyPocs[i % dummyPocs.length];
  return {
    id: `order-${i}`,
    timestamp: `01/05/2026 ${10 + (i % 8).toString().padStart(2, '0')}:${String(i % 60).padStart(2, '0')}:00`,
    jobId: `JOB-${String(i + 1).padStart(3, '0')}`,
    projectId: `PID-${String(Math.floor(i / 2) + 1).padStart(3, '0')}`,
    client: `Client ${i + 1}`,
    jobGenre: i % 2 === 0 ? 'Wedding' : 'Pre-Wedding',
    customIdName: `Booking Id`,
    customId: `FB-26-${1000 + i}`,
    salesExecutive: i % 2 === 0 ? 'Shubham Choubey' : 'Vaibhavi Agrahari',
    jobDate: `10/05/2026`,
    deliveryDate: `20/05/2026`,
    jobTime: `10:00 AM`,
    pocName: poc.name,
    pocContact: poc.phone,
    pocWhatsapp: poc.phone,
    pocEmail: `${poc.name.split(' ')[0].toLowerCase()}@example.com`,
    poc2ndEmail: `${poc.name.split(' ')[0].toLowerCase()}2@example.com`,
    jobCity: i % 3 === 0 ? 'Goa' : (i % 3 === 1 ? 'Jaipur' : 'Varanasi'),
    jobShootAddress: `Address ${i + 1}`,
    jobSpecification: `Details for job ${i + 1}`,
    deliverables: `Video, Photos`,
    packageAmount: 50000 + (i * 1000),
    operationsCost: 10000,
    taxableAmount: 40000 + (i * 1000),
    gst: (40000 + (i * 1000)) * 0.18,
    packageAmountWithTax: (40000 + (i * 1000)) * 1.18,
    isTokenReceived: i % 4 !== 0 ? 'Yes' : 'No'
  };
});

export default function OrderReceive() {
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState({
    searchQuery: '',
    jobGenre: '',
    salesExecutive: '',
    jobCity: '',
    pocName: '',
    fromDate: '',
    toDate: ''
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const filteredOrders = dummyData.filter(order => {
    if (filters.jobGenre && order.jobGenre !== filters.jobGenre) return false;
    if (filters.salesExecutive && order.salesExecutive !== filters.salesExecutive) return false;
    if (filters.jobCity && order.jobCity !== filters.jobCity) return false;
    if (filters.pocName && order.pocName !== filters.pocName) return false;

    if (filters.fromDate || filters.toDate) {
      const [day, month, year] = order.deliveryDate.split('/');
      const orderDateStr = `${year}-${month}-${day}`;
      if (filters.fromDate && orderDateStr < filters.fromDate) return false;
      if (filters.toDate && orderDateStr > filters.toDate) return false;
    }

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const match = Object.values(order).some(val =>
        val !== null && val !== undefined && String(val).toLowerCase().includes(q)
      );
      if (!match) return false;
    }
    return true;
  });

  const sortedOrders = filteredOrders.slice().reverse();
  const totalPages = Math.ceil(sortedOrders.length / itemsPerPage);
  const paginatedOrders = sortedOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="p-0 sm:p-2 md:p-6 space-y-2 md:space-y-6 flex flex-col h-full min-h-0">
      <div className="w-full bg-white p-3 rounded-xl border border-gray-100 shadow-sm mb-2">
        <div className="flex flex-col lg:flex-row items-center gap-2 w-full">
          <div className="flex items-center gap-2 w-full lg:w-auto lg:flex-[1.5]">
            <div className="relative flex-1 min-w-[150px]">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input
                type="text"
                placeholder="Search all fields..."
                value={filters.searchQuery}
                onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                className="w-full bg-white border border-gray-300 rounded-lg px-2 pl-8 py-0.5 focus:outline-none focus:border-sky-500 text-[10px] h-[30px] shadow-sm"
              />
            </div>
            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className={`lg:hidden flex items-center justify-center rounded-lg shadow-sm h-[30px] w-[30px] flex-shrink-0 transition ${showMobileFilters ? 'bg-sky-100 text-sky-700 border-sky-200' : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'}`}
            >
              <Filter size={14} />
            </button>
          </div>

          {/* Filters Section (Hidden on mobile by default) */}
          <div className={`${showMobileFilters ? 'flex' : 'hidden'} lg:flex items-center gap-2 flex-wrap lg:flex-nowrap flex-1 w-full lg:w-auto`}>

            <div className="flex-1 min-w-[120px]">
              <input
                type="text"
                placeholder="From Date"
                onFocus={(e) => (e.target.type = 'date')}
                onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                value={filters.fromDate}
                onChange={(e) => setFilters({ ...filters, fromDate: e.target.value })}
                className="w-full bg-white border border-gray-300 rounded-lg px-2 py-0.5 focus:outline-none focus:border-sky-500 text-[10px] h-[30px] shadow-sm"
              />
            </div>

            <div className="flex-1 min-w-[120px]">
              <input
                type="text"
                placeholder="To Date"
                onFocus={(e) => (e.target.type = 'date')}
                onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                value={filters.toDate}
                onChange={(e) => setFilters({ ...filters, toDate: e.target.value })}
                className="w-full bg-white border border-gray-300 rounded-lg px-2 py-0.5 focus:outline-none focus:border-sky-500 text-[10px] h-[30px] shadow-sm"
              />
            </div>

            <div className="flex-1 min-w-[120px]">
              <SearchableSelect
                value={filters.pocName}
                onChange={(val) => setFilters({ ...filters, pocName: val })}
                options={Array.from(new Set(dummyData.map(d => d.pocName)))}
                placeholder="All POCs"
              />
            </div>

            <div className="flex-1 min-w-[120px]">
              <SearchableSelect
                value={filters.jobGenre}
                onChange={(val) => setFilters({ ...filters, jobGenre: val })}
                options={Array.from(new Set(dummyData.map(d => d.jobGenre)))}
                placeholder="All Genres"
              />
            </div>

            <div className="flex-1 min-w-[120px]">
              <SearchableSelect
                value={filters.salesExecutive}
                onChange={(val) => setFilters({ ...filters, salesExecutive: val })}
                options={Array.from(new Set(dummyData.map(d => d.salesExecutive)))}
                placeholder="All Executives"
              />
            </div>

            <div className="flex-1 min-w-[120px]">
              <SearchableSelect
                value={filters.jobCity}
                onChange={(val) => setFilters({ ...filters, jobCity: val })}
                options={Array.from(new Set(dummyData.map(d => d.jobCity)))}
                placeholder="All Cities"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col pt-1 mt-2 flex-1 min-h-0">

          {/* Mobile View: Cards */}
          <div className="md:hidden flex flex-col gap-2 p-2 overflow-y-auto flex-1 bg-slate-50/50 pb-2">
            {paginatedOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-lg border border-sky-50 shadow-[0_2px_10px_-4px_rgba(79,70,229,0.1)] p-1.5 relative flex flex-col gap-1 transition-all">
                <div className="flex justify-between items-center mb-0">
                  <div className="flex items-center gap-1.5">
                    <div>
                      <span className="text-[8px] font-medium text-gray-400 uppercase tracking-widest block leading-none mb-0.5">{order.jobId}</span>
                      <h3 className="font-medium text-gray-900 text-[11px] uppercase tracking-tight leading-none mt-[2px]">
                        {order.client}
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-[1px]">
                    <span className="font-medium text-emerald-600 text-[12px] tracking-tight leading-none">₹{order.packageAmountWithTax.toFixed(2)}</span>
                    <div className="bg-sky-100/80 text-sky-700 px-1 py-[1px] rounded text-[7px] font-medium tracking-widest uppercase mt-[2px] leading-none">
                      {order.jobGenre}
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-slate-50 to-indigo-50/30 rounded p-1.5 border border-slate-100">
                  <div className="flex items-center gap-1 mb-0.5 border-b border-slate-200/60 pb-0.5">
                    <Calendar size={9} className="text-sky-400" />
                    <span className="text-[9px] font-medium text-slate-700 tracking-tight leading-none mt-[1px]">{order.jobDate}</span>
                    <span className="text-[8px] text-slate-400 font-medium ml-auto tracking-wider leading-none mt-[1px]">PID: {order.projectId}</span>
                  </div>
                  <div>
                    <p className="text-[8px] text-sky-500 font-medium mb-0 uppercase tracking-wider leading-none">City</p>
                    <p className="text-slate-700 text-[10px] leading-snug font-normal mt-[1px]">{order.jobCity}</p>
                  </div>
                </div>
              </div>
            ))}

            {filteredOrders.length === 0 && (
              <div className="p-4 text-center text-gray-500 bg-white rounded-xl border border-gray-100 shadow-sm font-medium text-xs">
                No entries found.
              </div>
            )}
          </div>

          {/* Desktop View: Table */}
          <div className="hidden md:block overflow-x-auto overflow-y-auto flex-1 min-h-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <table className="w-full min-w-[max-content] relative">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Timestamp</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">jobId</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">projectId</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Client</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Genre</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Custom Id Name</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Custom Id</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Select Sales Executive</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Date</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Delivery Date (On/Before)</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Time</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC Name</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC Contact</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC WhatsApp</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC E-mail</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC 2nd E-mail</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job City</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Shoot Address</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Specification / Instructions</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Deliverables</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Package Amount</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Operations Cost (Non-Taxable Amount)</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Taxable Amount</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">GST</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Package Amount With Tax</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Is Token Received</th>
                </tr>
              </thead>
              <tbody>
                {paginatedOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.timestamp}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-900 font-medium whitespace-nowrap">{order.jobId}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.projectId}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.client}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.jobGenre}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.customIdName}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.customId}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.salesExecutive}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.jobDate}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.deliveryDate}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.jobTime}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.pocName}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.pocContact}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.pocWhatsapp}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.pocEmail}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.poc2ndEmail}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.jobCity}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.jobShootAddress}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-500 max-w-xs truncate">{order.jobSpecification}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-500 max-w-xs truncate">{order.deliverables}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">₹{order.packageAmount.toFixed(2)}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">₹{order.operationsCost.toFixed(2)}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">₹{order.taxableAmount.toFixed(2)}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">₹{order.gst.toFixed(2)}</td>
                    <td className="px-4 py-2 text-center text-sm font-bold text-emerald-600 whitespace-nowrap">₹{order.packageAmountWithTax.toFixed(2)}</td>
                    <td className="px-4 py-2 text-center text-sm text-gray-700 whitespace-nowrap">{order.isTokenReceived}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredOrders.length === 0 && (
              <div className="p-8 text-center text-gray-500">
                No entries found.
              </div>
            )}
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
                  {filteredOrders.length > 0 ? ((currentPage - 1) * itemsPerPage) + 1 : 0}-{Math.min(currentPage * itemsPerPage, sortedOrders.length)} of {sortedOrders.length}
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
    </div>
  );
}
