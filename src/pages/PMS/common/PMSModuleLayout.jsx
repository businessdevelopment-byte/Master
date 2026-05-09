import React, { useState } from 'react';
import { Search, Calendar, Filter, Clock, CheckCircle } from 'lucide-react';

const PMSModuleLayout = ({ title, pendingComponent, historyComponent, filters, setFilters }) => {
  const [activeTab, setActiveTab] = useState('pending');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // If filters are not passed as props, manage them locally (though passing them is better for shared state)
  const [localFilters, setLocalFilters] = useState({
    searchQuery: '',
    fromDate: '',
    toDate: ''
  });

  const currentFilters = filters || localFilters;
  const currentSetFilters = setFilters || setLocalFilters;

  return (
    <div className="flex flex-col h-full p-0 sm:p-2 md:p-6 space-y-2 md:space-y-4 min-h-0 overflow-hidden bg-slate-50/50">
      {/* Unified One-Row Header */}
      <div className="w-full bg-white p-2 rounded-xl border border-gray-100 shadow-sm mb-2 flex-shrink-0">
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
              <Clock size={14} className={activeTab === 'pending' ? 'text-sky-500' : ''} />
              Pending
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 lg:flex-none py-1 px-4 font-bold transition text-sm rounded-md whitespace-nowrap flex items-center justify-center gap-1.5 h-[32px] ${activeTab === 'history'
                ? 'bg-white text-sky-700 shadow-sm'
                : 'text-slate-500 hover:bg-slate-200/50'
                }`}
            >
              <CheckCircle size={14} className={activeTab === 'history' ? 'text-sky-500' : ''} />
              History
            </button>
          </div>

          {/* Title - Added for context if needed, but Re-confirmation skips it to save space */}
          <div className="hidden xl:block px-4 border-l border-slate-200">
            <h1 className="text-sm font-bold text-slate-800 truncate max-w-[200px]">{title}</h1>
          </div>

          {/* Center/Right: Search & Filters Section */}
          <div className="flex flex-col lg:flex-row lg:flex-nowrap items-center gap-1.5 lg:gap-1 flex-1 w-full lg:w-auto">
            <div className="flex items-center gap-1.5 lg:gap-1 w-full lg:flex-1 lg:min-w-[150px]">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={12} />
                <input
                  type="text"
                  placeholder="Search jobs..."
                  value={currentFilters.searchQuery}
                  onChange={(e) => currentSetFilters({ ...currentFilters, searchQuery: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg pl-8 pr-3 focus:outline-none focus:border-sky-500 text-[11px] h-[32px] shadow-sm transition-all placeholder:text-slate-400"
                />
              </div>

              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden flex items-center justify-center rounded-lg shadow-sm h-[32px] w-[32px] flex-shrink-0 bg-white border border-slate-200 text-slate-600 transition-all active:bg-slate-50"
              >
                <Filter size={14} />
              </button>
            </div>

            <div className={`${showMobileFilters ? 'grid grid-cols-2' : 'hidden'} lg:flex lg:flex-nowrap items-center gap-1 xl:gap-1.5 w-full lg:w-auto animate-in fade-in lg:animate-none justify-end`}>
              <div className="relative w-full lg:w-[105px] xl:w-[120px]">
                <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={11} />
                <input
                  type="text"
                  placeholder="From"
                  onFocus={(e) => (e.target.type = 'date')}
                  onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                  value={currentFilters.fromDate}
                  onChange={(e) => currentSetFilters({ ...currentFilters, fromDate: e.target.value })}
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
                  value={currentFilters.toDate}
                  onChange={(e) => currentSetFilters({ ...currentFilters, toDate: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg pl-7 pr-1 focus:outline-none focus:border-sky-500 text-[11px] h-[32px] shadow-sm transition-all"
                />
              </div>

              <button
                onClick={() => currentSetFilters({ searchQuery: '', fromDate: '', toDate: '' })}
                className="w-full lg:w-auto px-3 h-[32px] bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-600 rounded-lg text-[11px] font-bold transition-all border border-slate-200 hover:border-rose-200 active:scale-95 whitespace-nowrap"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col pt-1 flex-1 min-h-0 overflow-hidden">
        {activeTab === 'pending' 
          ? React.cloneElement(pendingComponent, { filters: currentFilters }) 
          : React.cloneElement(historyComponent, { filters: currentFilters })
        }
      </div>
    </div>
  );
};

export default PMSModuleLayout;
