import React, { useState, useEffect, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight, Calendar, Filter, Save, Users as UsersIcon } from 'lucide-react';
import SearchableSelect from '../../../components/common/SearchableSelect';

const assignMembers = [
  { name: 'Amit Kumar', email: 'amit.k@example.com', phone: '9876543201' },
  { name: 'Priya Singh', email: 'priya.s@example.com', phone: '9876543202' },
  { name: 'Rahul Sharma', email: 'rahul.s@example.com', phone: '9876543203' },
  { name: 'Sneha Gupta', email: 'sneha.g@example.com', phone: '9876543204' },
  { name: 'Vikram Patel', email: 'vikram.p@example.com', phone: '9876543205' },
  { name: 'Neha Verma', email: 'neha.v@example.com', phone: '9876543206' },
  { name: 'Rohan Desai', email: 'rohan.d@example.com', phone: '9876543207' },
  { name: 'Kavita Joshi', email: 'kavita.j@example.com', phone: '9876543208' },
  { name: 'Suresh Menon', email: 'suresh.m@example.com', phone: '9876543209' },
  { name: 'Pooja Reddy', email: 'pooja.r@example.com', phone: '9876543210' },
  { name: 'Manish Iyer', email: 'manish.i@example.com', phone: '9876543211' },
  { name: 'Anjali Nair', email: 'anjali.n@example.com', phone: '9876543212' },
  { name: 'Karan Malhotra', email: 'karan.m@example.com', phone: '9876543213' },
  { name: 'Divya Rao', email: 'divya.r@example.com', phone: '9876543214' },
  { name: 'Arjun Das', email: 'arjun.d@example.com', phone: '9876543215' }
];

const dummyPocs = [
  { name: 'Amrit Kaushal', phone: '7004600473' },
  { name: 'Tanushree Saha', phone: '9876543210' },
  { name: 'Saumya', phone: '7008753763' },
  { name: 'Praneeth', phone: '9121018642' },
  { name: 'Chaman Goyal', phone: '7077378777' },
  { name: 'Maha', phone: '9876543211' }
];

const initialPendingData = Array.from({ length: 10 }).map((_, i) => {
  const poc = dummyPocs[i % dummyPocs.length];
  return {
    id: `order-${i}`,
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
    isTokenReceived: i % 4 !== 0 ? 'Yes' : 'No',
    isSelected: false,
    assignedMember: '',
    assignedEmail: '',
    assignedPhone: '',
    remarks: ''
  };
});

const initialHistoryData = Array.from({ length: 90 }).map((_, i) => {
  const poc = dummyPocs[i % dummyPocs.length];
  const member = assignMembers[i % assignMembers.length];
  const globalIndex = i + 10; // Start from 11
  return {
    id: `hist-${i}`,
    jobId: `JOB-${String(globalIndex + 1).padStart(3, '0')}`,
    projectId: `PID-${String(Math.floor(globalIndex / 2) + 1).padStart(3, '0')}`,
    client: `Client ${globalIndex + 1}`,
    assignMemberName: member.name,
    assignMemberEmail: member.email,
    assignMemberPhone: member.phone,
    remarks: `Assigned for job ${globalIndex + 1} processing`,
    jobGenre: globalIndex % 2 === 0 ? 'Wedding' : 'Pre-Wedding',
    customIdName: `Booking Id`,
    customId: `FB-26-${1000 + globalIndex}`,
    salesExecutive: globalIndex % 2 === 0 ? 'Shubham Choubey' : 'Vaibhavi Agrahari',
    jobDate: `10/05/2026`,
    deliveryDate: `20/05/2026`,
    jobTime: `10:00 AM`,
    pocName: poc.name,
    pocContact: poc.phone,
    pocWhatsapp: poc.phone,
    pocEmail: `${poc.name.split(' ')[0].toLowerCase()}@example.com`,
    poc2ndEmail: `${poc.name.split(' ')[0].toLowerCase()}2@example.com`,
    jobCity: globalIndex % 3 === 0 ? 'Goa' : (globalIndex % 3 === 1 ? 'Jaipur' : 'Varanasi'),
    jobShootAddress: `Address ${globalIndex + 1}`,
    jobSpecification: `Details for job ${globalIndex + 1}`,
    deliverables: `Video, Photos`,
    packageAmount: 50000 + (globalIndex * 1000),
    operationsCost: 10000,
    taxableAmount: 40000 + (globalIndex * 1000),
    gst: (40000 + (globalIndex * 1000)) * 0.18,
    packageAmountWithTax: (40000 + (globalIndex * 1000)) * 1.18,
    isTokenReceived: globalIndex % 4 !== 0 ? 'Yes' : 'No'
  };
});

export default function AssignMember() {
  const [activeTab, setActiveTab] = useState('pending');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [pendingData, setPendingData] = useState(initialPendingData);
  // Using initialHistoryData directly for the prototype to avoid state sync issues
  const historyData = initialHistoryData;

  const [filters, setFilters] = useState({
    searchQuery: '',
    jobGenre: '',
    jobCity: '',
    assignMemberName: '',
    salesExecutive: '',
    fromDate: '',
    toDate: ''
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, activeTab]);

  const handleCheckboxChange = (id) => {
    setPendingData(prev => prev.map(row =>
      row.id === id ? { ...row, isSelected: !row.isSelected } : row
    ));
  };

  const handleMemberChange = (id, memberName) => {
    const member = assignMembers.find(m => m.name === memberName);
    setPendingData(prev => prev.map(row =>
      row.id === id ? {
        ...row,
        assignedMember: memberName,
        assignedEmail: member ? member.email : '',
        assignedPhone: member ? member.phone : ''
      } : row
    ));
  };

  const handleRemarksChange = (id, remarks) => {
    setPendingData(prev => prev.map(row =>
      row.id === id ? { ...row, remarks } : row
    ));
  };

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    setPendingData(prev => prev.map(row => ({ ...row, isSelected: checked })));
  };

  const currentData = activeTab === 'pending' ? pendingData : historyData;

  const filteredData = useMemo(() => {
    return currentData.filter(item => {
      if (filters.jobGenre && item.jobGenre !== filters.jobGenre) return false;
      if (filters.salesExecutive && item.salesExecutive !== filters.salesExecutive) return false;
      if (activeTab === 'pending' && filters.jobCity && item.jobCity !== filters.jobCity) return false;
      if (activeTab === 'history' && filters.assignMemberName && item.assignMemberName !== filters.assignMemberName) return false;

      // Date filtering
      if (filters.fromDate || filters.toDate) {
        // Convert "10/05/2026" to "2026-05-10" for comparison
        const [day, month, year] = item.jobDate.split('/');
        const itemDateStr = `${year}-${month}-${day}`;
        
        if (filters.fromDate && itemDateStr < filters.fromDate) return false;
        if (filters.toDate && itemDateStr > filters.toDate) return false;
      }

      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const match = Object.values(item).some(val =>
          val !== null && val !== undefined && String(val).toLowerCase().includes(q)
        );
        if (!match) return false;
      }
      return true;
    });
  }, [currentData, filters, activeTab]);

  const sortedData = filteredData.slice().reverse();
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginatedData = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const allSelected = activeTab === 'pending' && paginatedData.length > 0 && paginatedData.every(row => row.isSelected);

  return (
    <div className="p-0 sm:p-2 md:p-6 space-y-2 md:space-y-4 flex flex-col h-full min-h-0">

      {/* Unified One-Row Header */}
      <div className="w-full bg-white p-2 rounded-xl border border-gray-100 shadow-sm mb-2">
        <div className="flex flex-col lg:flex-row lg:flex-nowrap items-center justify-between gap-3">
          
          {/* Left: Tabs Section */}
          <div className="flex bg-slate-100/80 p-0.5 rounded-lg w-full lg:w-auto flex-shrink-0">
            <button
              onClick={() => setActiveTab('pending')}
              className={`flex-1 lg:flex-none py-1 px-4 font-bold transition text-sm rounded-md whitespace-nowrap flex items-center justify-center gap-1.5 h-[32px] ${activeTab === 'pending'
                ? 'bg-white text-sky-700 shadow-sm'
                : 'text-slate-500 hover:bg-slate-200/50'
                }`}
            >
              Pending <span className="opacity-60 text-[11px]">({pendingData.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 lg:flex-none py-1 px-4 font-bold transition text-sm rounded-md whitespace-nowrap flex items-center justify-center gap-1.5 h-[32px] ${activeTab === 'history'
                ? 'bg-white text-sky-700 shadow-sm'
                : 'text-slate-500 hover:bg-slate-200/50'
                }`}
            >
              History <span className="opacity-60 text-[11px]">({historyData.length})</span>
            </button>
          </div>

          {/* Center/Right: Search & Filters Section */}
          <div className="flex flex-col lg:flex-row lg:flex-nowrap items-center gap-1.5 lg:gap-1 flex-1 w-full lg:w-auto">
            {/* Mobile Row: Search & Filter Icon */}
            <div className="flex items-center gap-1.5 lg:gap-1 w-full lg:flex-1 lg:min-w-[150px]">
              {/* Search - Flexible Grow */}
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={12} />
                <input
                  type="text"
                  placeholder="Search orders..."
                  value={filters.searchQuery}
                  onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg pl-8 pr-3 focus:outline-none focus:border-sky-500 text-[11px] h-[32px] shadow-sm transition-all placeholder:text-slate-400"
                />
              </div>

              {/* Filter Toggle (Visible on Mobile) */}
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden flex items-center justify-center rounded-lg shadow-sm h-[32px] w-[32px] flex-shrink-0 bg-white border border-slate-200 text-slate-600 transition-all active:bg-slate-50"
              >
                <Filter size={14} />
              </button>
            </div>

            {/* Filters Row */}
            <div className={`${showMobileFilters ? 'grid grid-cols-2' : 'hidden'} lg:flex lg:flex-nowrap items-center gap-1 xl:gap-1.5 w-full lg:w-auto animate-in fade-in lg:animate-none justify-end`}>
              <div className="relative w-full lg:w-[105px] xl:w-[120px]">
                <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={11} />
                <input
                  type="text"
                  placeholder="From"
                  onFocus={(e) => (e.target.type = 'date')}
                  onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                  value={filters.fromDate}
                  onChange={(e) => setFilters({ ...filters, fromDate: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg pl-7 pr-1 focus:outline-none focus:border-sky-500 text-[11px] h-[32px] shadow-sm transition-all"
                />
              </div>

              <div className="relative w-full lg:w-[105px] xl:w-[120px]">
                <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={11} />
                <input
                  type="text"
                  placeholder="To"
                  onFocus={(e) => (e.target.type = 'date')}
                  onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                  value={filters.toDate}
                  onChange={(e) => setFilters({ ...filters, toDate: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg pl-7 pr-1 focus:outline-none focus:border-sky-500 text-[11px] h-[32px] shadow-sm transition-all"
                />
              </div>

              <div className="w-full lg:w-[115px] xl:w-[130px]">
                <SearchableSelect
                  value={filters.jobGenre}
                  onChange={(val) => setFilters({ ...filters, jobGenre: val })}
                  options={Array.from(new Set([...initialPendingData, ...initialHistoryData].map(d => d.jobGenre)))}
                  placeholder="Genre"
                />
              </div>

              <div className="w-full lg:w-[115px] xl:w-[130px]">
                {activeTab === 'pending' ? (
                  <SearchableSelect
                    value={filters.jobCity}
                    onChange={(val) => setFilters({ ...filters, jobCity: val })}
                    options={Array.from(new Set(initialPendingData.map(d => d.jobCity)))}
                    placeholder="City"
                  />
                ) : (
                  <SearchableSelect
                    value={filters.assignMemberName}
                    onChange={(val) => setFilters({ ...filters, assignMemberName: val })}
                    options={Array.from(new Set(initialHistoryData.map(d => d.assignMemberName)))}
                    placeholder="Member"
                  />
                )}
              </div>

              <div className="w-full lg:w-[115px] xl:w-[130px]">
                <SearchableSelect
                  value={filters.salesExecutive}
                  onChange={(val) => setFilters({ ...filters, salesExecutive: val })}
                  options={Array.from(new Set([...initialPendingData, ...initialHistoryData].map(d => d.salesExecutive)))}
                  placeholder="Exec."
                />
              </div>
            </div>

            {/* Save Button */}
            {activeTab === 'pending' && (
              <button className="bg-sky-600 hover:bg-sky-700 text-white rounded-lg flex items-center justify-center h-[32px] w-full lg:w-[75px] xl:w-[85px] flex-shrink-0 shadow-md shadow-indigo-100 transition-all active:scale-95 text-[11px] font-bold gap-1.5 px-2">
                <Save size={13} />
                <span className="lg:hidden">Save Changes</span>
                <span className="hidden lg:inline">Save</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col pt-1 flex-1 min-h-0">

        {/* Mobile View: Cards */}
        <div className="md:hidden flex flex-col gap-2 p-2 overflow-y-auto flex-1 bg-slate-50/50 pb-2">
          {paginatedData.map((order) => (
            <div key={order.id} className="bg-white rounded-lg border border-sky-50 shadow-[0_2px_10px_-4px_rgba(79,70,229,0.1)] p-1.5 relative flex flex-col gap-1 transition-all">
              {/* Top Row: Info */}
              <div className="flex justify-between items-center mb-0">
                <div className="flex items-center gap-1.5">
                  {activeTab === 'pending' && (
                    <input
                      type="checkbox"
                      checked={order.isSelected}
                      onChange={() => handleCheckboxChange(order.id)}
                      className="w-3.5 h-3.5 text-sky-600 rounded border-gray-300 focus:ring-sky-500 cursor-pointer"
                    />
                  )}
                  <div>
                    <span className="text-[8px] font-medium text-gray-400 uppercase tracking-widest block leading-none mb-0.5">{order.jobId}</span>
                    <h3 className="font-medium text-gray-900 text-[11px] uppercase tracking-tight leading-none mt-[2px]">
                      {order.client}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-[1px]">
                  <span className="font-medium text-sky-600 text-[12px] tracking-tight leading-none">₹{order.packageAmountWithTax.toFixed(2)}</span>
                  <div className="bg-sky-100/80 text-sky-700 px-1 py-[1px] rounded text-[7px] font-medium tracking-widest uppercase mt-[2px] leading-none">
                    {order.jobGenre}
                  </div>
                </div>
              </div>

              {/* Remarks and Date / Job Details */}
              <div className="bg-gradient-to-r from-slate-50 to-indigo-50/30 rounded p-1.5 border border-slate-100">
                <div className="flex items-center gap-1 mb-0.5 border-b border-slate-200/60 pb-0.5">
                  <Calendar size={9} className="text-sky-400" />
                  <span className="text-[9px] font-medium text-slate-700 tracking-tight leading-none mt-[1px]">{order.jobDate}</span>
                  <span className="text-[8px] text-slate-400 font-medium ml-auto tracking-wider leading-none mt-[1px]">CITY: {order.jobCity}</span>
                </div>

                {activeTab === 'pending' ? (
                  <div className={`space-y-1.5 mt-1 transition-opacity ${!order.isSelected ? 'opacity-50' : ''}`}>
                    <div className="flex flex-col gap-0.5">
                      <p className="text-[8px] text-sky-500 font-medium mb-0 uppercase tracking-wider leading-none">Assign Member</p>
                      <SearchableSelect
                        value={order.assignedMember}
                        onChange={(val) => handleMemberChange(order.id, val)}
                        options={assignMembers.map(m => m.name)}
                        placeholder="Select Member"
                        disabled={!order.isSelected}
                      />
                    </div>
                    {order.assignedMember && (
                      <div className="flex gap-2 text-[8px] text-gray-500 font-medium">
                        <span className="truncate">📧 {order.assignedEmail}</span>
                        <span className="truncate">📞 {order.assignedPhone}</span>
                      </div>
                    )}
                    <div className="flex flex-col gap-0.5">
                      <p className="text-[8px] text-sky-500 font-medium mb-0 uppercase tracking-wider leading-none">Remarks</p>
                      <input
                        type="text"
                        value={order.remarks}
                        onChange={(e) => handleRemarksChange(order.id, e.target.value)}
                        disabled={!order.isSelected}
                        placeholder="Add remarks..."
                        className="w-full bg-white border border-gray-200 rounded px-2 py-1 text-[10px] h-[28px] focus:outline-none focus:border-sky-500 shadow-sm"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1.5 mt-1">
                    <div className="flex justify-between items-center">
                      <p className="text-[8px] text-sky-500 font-medium mb-0 uppercase tracking-wider leading-none">Assigned To</p>
                      <span className="text-[10px] font-bold text-sky-700">{order.assignMemberName}</span>
                    </div>
                    <p className="text-slate-700 text-[10px] leading-snug font-normal mt-[1px]">
                      {order.remarks || 'No remarks provided.'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}

          {filteredData.length === 0 && (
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
                {activeTab === 'pending' ? (
                  <>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">
                      <div className="flex items-center justify-center gap-2">
                        <input
                          type="checkbox"
                          checked={allSelected}
                          onChange={handleSelectAll}
                          className="w-4 h-4 text-sky-600 rounded border-gray-300 focus:ring-sky-500 cursor-pointer"
                        />
                        Action
                      </div>
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Assigned Member</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Assigned Member Email</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Assigned Member Phone</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Remarks</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">jobId</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">projectId</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Client</th>
                  </>
                ) : (
                  <>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">jobId</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">projectId</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Client</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Assign Member Name</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Assign Member Email</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Assign Member Phone</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Remarks</th>
                  </>
                )}
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Genre</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Custom Id Name</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Custom Id</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Select Sales Executive</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Date</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Delivery Date (On/Before)</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Time</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC Name</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC Contact</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC WhatsApp</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC E-mail</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">POC 2nd E-mail</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job City</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Shoot Address</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Job Specification / Instructions</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Deliverables</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Package Amount</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Operations Cost (Non-Taxable Amount)</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Taxable Amount</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">GST</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Package Amount With Tax</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900 whitespace-nowrap">Is Token Received</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((item) => (
                <tr key={item.id} className={`border-b border-gray-200 transition-colors ${item.isSelected ? 'bg-sky-50/30' : 'hover:bg-gray-50'}`}>
                  {activeTab === 'pending' ? (
                    <>
                      <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={item.isSelected}
                          onChange={() => handleCheckboxChange(item.id)}
                          className="w-4 h-4 text-sky-600 rounded border-gray-300 focus:ring-sky-500 cursor-pointer"
                        />
                      </td>
                      <td className="px-4 py-2 text-center text-xs text-gray-700 whitespace-nowrap min-w-[180px]">
                        <SearchableSelect
                          value={item.assignedMember}
                          onChange={(val) => handleMemberChange(item.id, val)}
                          options={assignMembers.map(m => m.name)}
                          placeholder="Select Member"
                          disabled={!item.isSelected}
                        />
                      </td>
                      <td className="px-4 py-2 text-center text-[11px] text-gray-700 whitespace-nowrap">{item.assignedEmail || '-'}</td>
                      <td className="px-4 py-2 text-center text-[11px] text-gray-700 whitespace-nowrap">{item.assignedPhone || '-'}</td>
                      <td className="px-4 py-2 text-center text-xs text-gray-700 whitespace-nowrap">
                        <input
                          type="text"
                          value={item.remarks}
                          onChange={(e) => handleRemarksChange(item.id, e.target.value)}
                          disabled={!item.isSelected}
                          placeholder="Add remarks..."
                          className="w-44 border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:border-sky-500 disabled:bg-gray-100 disabled:opacity-70 text-[11px] h-[30px]"
                        />
                      </td>
                      <td className="px-4 py-3 text-center text-sm text-gray-900 font-medium whitespace-nowrap">{item.jobId}</td>
                      <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.projectId}</td>
                      <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.client}</td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-3 text-center text-sm text-gray-900 font-medium whitespace-nowrap">{item.jobId}</td>
                      <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.projectId}</td>
                      <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.client}</td>
                      <td className="px-4 py-3 text-center text-sm font-semibold text-sky-700 whitespace-nowrap">{item.assignMemberName}</td>
                      <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.assignMemberEmail}</td>
                      <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.assignMemberPhone}</td>
                      <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.remarks}</td>
                    </>
                  )}
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.jobGenre}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.customIdName}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.customId}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.salesExecutive}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.jobDate}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.deliveryDate}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.jobTime}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.pocName}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.pocContact}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.pocWhatsapp}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.pocEmail}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.poc2ndEmail}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.jobCity}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.jobShootAddress}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-500 max-w-xs truncate">{item.jobSpecification}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-500 max-w-xs truncate">{item.deliverables}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">₹{item.packageAmount.toFixed(2)}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">₹{item.operationsCost.toFixed(2)}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">₹{item.taxableAmount.toFixed(2)}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">₹{item.gst.toFixed(2)}</td>
                  <td className="px-4 py-3 text-center text-sm font-bold text-emerald-600 whitespace-nowrap">₹{item.packageAmountWithTax.toFixed(2)}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{item.isTokenReceived}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredData.length === 0 && (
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
                {filteredData.length > 0 ? ((currentPage - 1) * itemsPerPage) + 1 : 0}-{Math.min(currentPage * itemsPerPage, sortedData.length)} of {sortedData.length}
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
