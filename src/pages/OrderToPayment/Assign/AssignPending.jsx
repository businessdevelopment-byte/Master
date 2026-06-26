import React, { useState, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight, Calendar, Filter, Plus } from 'lucide-react';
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

const initialData = Array.from({ length: 50 }).map((_, i) => {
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
    // New fields for Assign
    isSelected: false,
    assignedMember: '',
    assignedEmail: '',
    assignedPhone: '',
    remarks: ''
  };
});

export default function AssignPending() {
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [data, setData] = useState(initialData);
  const [filters, setFilters] = useState({
    searchQuery: '',
    jobGenre: '',
    jobCity: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const handleCheckboxChange = (id) => {
    setData(prev => prev.map(row => 
      row.id === id ? { ...row, isSelected: !row.isSelected } : row
    ));
  };

  const handleMemberChange = (id, memberName) => {
    const member = assignMembers.find(m => m.name === memberName);
    setData(prev => prev.map(row => 
      row.id === id ? { 
        ...row, 
        assignedMember: memberName,
        assignedEmail: member ? member.email : '',
        assignedPhone: member ? member.phone : ''
      } : row
    ));
  };

  const handleRemarksChange = (id, remarks) => {
    setData(prev => prev.map(row => 
      row.id === id ? { ...row, remarks } : row
    ));
  };

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    setData(prev => prev.map(row => ({ ...row, isSelected: checked })));
  };

  const filteredOrders = data.filter(order => {
    if (filters.jobGenre && order.jobGenre !== filters.jobGenre) return false;
    if (filters.jobCity && order.jobCity !== filters.jobCity) return false;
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

  const allSelected = paginatedOrders.length > 0 && paginatedOrders.every(row => row.isSelected);

  return (
    <div className="flex flex-col h-full min-h-0 space-y-2 md:space-y-4">
      {/* Filter Row */}
      <div className="flex flex-col lg:flex-row items-center gap-2 lg:gap-3 w-full">
        {/* Search + Mobile Buttons */}
        <div className="flex items-center gap-2 w-full lg:w-auto lg:flex-[1.5]">
          <div className="flex-1 w-full relative">
            <Search className="absolute left-2.5 top-[9px] lg:top-[11px] text-gray-400" size={14} />
            <input
              type="text"
              placeholder="Search all fields..."
              value={filters.searchQuery}
              onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
              className="w-full bg-white border border-gray-300 rounded-lg lg:rounded pl-8 pr-2 py-1.5 focus:outline-none focus:border-sky-500 text-xs md:text-sm h-[32px] md:h-[38px]"
            />
          </div>
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className={`lg:hidden flex items-center justify-center rounded-lg shadow-sm h-[32px] w-[32px] flex-shrink-0 transition ${showMobileFilters ? 'bg-sky-100 text-sky-700 border-sky-200' : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'}`}
          >
            <Filter size={14} />
          </button>
          {/* Mobile Save Button */}
          <button className="bg-sky-600 hover:bg-sky-700 text-white rounded-lg flex items-center justify-center lg:hidden h-[32px] w-[32px] flex-shrink-0 shadow-sm transition">
            <Plus size={16} />
          </button>
        </div>

        {/* Filters */}
        <div className={`${showMobileFilters ? 'grid' : 'hidden'} lg:flex grid-cols-2 lg:flex-row gap-2 w-full lg:w-auto lg:flex-[3] items-center`}>
          <select
            value={filters.jobGenre}
            onChange={(e) => setFilters({ ...filters, jobGenre: e.target.value })}
            className="w-full bg-white border border-gray-300 rounded-lg lg:rounded px-2 py-1.5 focus:outline-none focus:border-sky-500 text-[11px] md:text-sm h-[32px] md:h-[38px]"
          >
            <option value="">All Genres</option>
            {Array.from(new Set(initialData.map(d => d.jobGenre))).map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
          <select
            value={filters.jobCity}
            onChange={(e) => setFilters({ ...filters, jobCity: e.target.value })}
            className="w-full bg-white border border-gray-300 rounded-lg lg:rounded px-2 py-1.5 focus:outline-none focus:border-sky-500 text-[11px] md:text-sm h-[32px] md:h-[38px]"
          >
            <option value="">All Cities</option>
            {Array.from(new Set(initialData.map(d => d.jobCity))).map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* Desktop Save Button */}
        <button className="hidden lg:flex bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 h-[38px] rounded-lg font-semibold items-center justify-center gap-2 transition shadow-sm w-full lg:w-auto flex-shrink-0 whitespace-nowrap">
          Save Assignments
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col pt-1 mt-2 flex-1 min-h-0">
        
        {/* Mobile View: Cards */}
        <div className="md:hidden flex flex-col gap-2 p-2 overflow-y-auto flex-1 bg-slate-50/50 pb-2">
          {paginatedOrders.map((order) => (
            <div key={order.id} className={`bg-white rounded-lg border border-sky-50 shadow-[0_2px_10px_-4px_rgba(79,70,229,0.1)] p-2 relative flex flex-col gap-2 transition-all ${order.isSelected ? 'ring-2 ring-sky-500 ring-inset' : ''}`}>
              {/* Header: Select + Info */}
              <div className="flex justify-between items-start gap-2">
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    checked={order.isSelected}
                    onChange={() => handleCheckboxChange(order.id)}
                    className="w-4 h-4 text-sky-600 rounded border-gray-300 focus:ring-sky-500 cursor-pointer flex-shrink-0"
                  />
                  <div>
                    <span className="text-[8px] font-medium text-gray-400 uppercase tracking-widest block leading-none mb-0.5">{order.jobId}</span>
                    <h3 className="font-medium text-gray-900 text-[11px] uppercase tracking-tight leading-none mt-[2px]">
                      {order.client}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-[1px]">
                  <span className="font-medium text-sky-600 text-[10px] tracking-tight leading-none">₹{order.packageAmountWithTax.toFixed(2)}</span>
                  <div className="bg-sky-100/80 text-sky-700 px-1 py-[1px] rounded text-[7px] font-medium tracking-widest uppercase mt-[2px] leading-none">
                    {order.jobGenre}
                  </div>
                </div>
              </div>

              {/* Assignment Controls (Only enabled if selected) */}
              <div className={`grid grid-cols-1 gap-2 p-1.5 rounded border transition-colors ${order.isSelected ? 'bg-sky-50/50 border-sky-100' : 'bg-gray-50 border-gray-100 opacity-60'}`}>
                <div>
                  <label className="text-[8px] text-sky-500 font-bold uppercase tracking-wider block mb-1">Assign Member</label>
                  <select
                    value={order.assignedMember}
                    onChange={(e) => handleMemberChange(order.id, e.target.value)}
                    disabled={!order.isSelected}
                    className="w-full border border-gray-200 rounded px-2 py-1 text-[10px] focus:outline-none focus:border-sky-500 bg-white"
                  >
                    <option value="">Select Member</option>
                    {assignMembers.map(m => (
                      <option key={m.name} value={m.name}>{m.name}</option>
                    ))}
                  </select>
                </div>
                
                {order.assignedMember && (
                  <div className="grid grid-cols-2 gap-2 text-[9px] text-gray-600">
                    <div>
                      <span className="block text-gray-400 text-[7px] uppercase font-bold">Email</span>
                      <span className="truncate block font-medium">{order.assignedEmail}</span>
                    </div>
                    <div>
                      <span className="block text-gray-400 text-[7px] uppercase font-bold">Phone</span>
                      <span className="truncate block font-medium">{order.assignedPhone}</span>
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-[8px] text-sky-500 font-bold uppercase tracking-wider block mb-1">Remarks</label>
                  <input
                    type="text"
                    value={order.remarks}
                    onChange={(e) => handleRemarksChange(order.id, e.target.value)}
                    disabled={!order.isSelected}
                    placeholder="Add remarks..."
                    className="w-full border border-gray-200 rounded px-2 py-1 text-[10px] focus:outline-none focus:border-sky-500 bg-white"
                  />
                </div>
              </div>

              {/* Job Info Footer */}
              <div className="flex items-center gap-1 mt-1 text-[9px] text-slate-500 border-t border-slate-100 pt-1.5">
                <Calendar size={9} className="text-sky-400" />
                <span className="font-medium">{order.jobDate}</span>
                <span className="mx-1">•</span>
                <span className="truncate">{order.jobCity}</span>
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
              {paginatedOrders.map((order) => (
                <tr key={order.id} className={`border-b border-gray-200 transition-colors ${order.isSelected ? 'bg-sky-50/30' : 'hover:bg-gray-50'}`}>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">
                    <input 
                      type="checkbox" 
                      checked={order.isSelected}
                      onChange={() => handleCheckboxChange(order.id)}
                      className="w-4 h-4 text-sky-600 rounded border-gray-300 focus:ring-sky-500 cursor-pointer"
                    />
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">
                    <select
                      value={order.assignedMember}
                      onChange={(e) => handleMemberChange(order.id, e.target.value)}
                      disabled={!order.isSelected}
                      className="w-48 border border-gray-300 rounded-md px-2 py-1.5 focus:outline-none focus:border-sky-500 disabled:bg-gray-100 disabled:opacity-70 text-sm"
                    >
                      <option value="">Select Member</option>
                      {assignMembers.map(m => (
                        <option key={m.name} value={m.name}>{m.name}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.assignedEmail || '-'}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.assignedPhone || '-'}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">
                    <input
                      type="text"
                      value={order.remarks}
                      onChange={(e) => handleRemarksChange(order.id, e.target.value)}
                      disabled={!order.isSelected}
                      placeholder="Add remarks..."
                      className="w-48 border border-gray-300 rounded-md px-2 py-1.5 focus:outline-none focus:border-sky-500 disabled:bg-gray-100 disabled:opacity-70 text-sm"
                    />
                  </td>
                  
                  <td className="px-4 py-3 text-center text-sm text-gray-900 font-medium whitespace-nowrap">{order.jobId}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.projectId}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.client}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.jobGenre}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.customIdName}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.customId}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.salesExecutive}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.jobDate}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.deliveryDate}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.jobTime}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.pocName}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.pocContact}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.pocWhatsapp}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.pocEmail}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.poc2ndEmail}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.jobCity}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.jobShootAddress}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-500 max-w-xs truncate">{order.jobSpecification}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-500 max-w-xs truncate">{order.deliverables}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">₹{order.packageAmount.toFixed(2)}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">₹{order.operationsCost.toFixed(2)}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">₹{order.taxableAmount.toFixed(2)}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">₹{order.gst.toFixed(2)}</td>
                  <td className="px-4 py-3 text-center text-sm font-bold text-emerald-600 whitespace-nowrap">₹{order.packageAmountWithTax.toFixed(2)}</td>
                  <td className="px-4 py-3 text-center text-sm text-gray-700 whitespace-nowrap">{order.isTokenReceived}</td>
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
