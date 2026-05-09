import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, User, Calendar, Settings } from 'lucide-react';

const PMSTable = ({ columns, data, onAction, actionLabel, actionIcon: ActionIcon, filters }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const filteredData = data.filter(item => {
    // Apply search filter
    if (filters?.searchQuery) {
      const searchStr = Object.values(item).join(' ').toLowerCase();
      if (!searchStr.includes(filters.searchQuery.toLowerCase())) return false;
    }

    // Dynamic date field detection
    const itemDateStr = item.jobDate || item.createdDate || (item.timestamp && item.timestamp.split(' ')[0]);
    
    if (itemDateStr) {
      // Normalize date format (DD/MM/YYYY to YYYY-MM-DD if needed)
      const normalizedDate = itemDateStr.includes('/') 
        ? itemDateStr.split('/').reverse().join('-') 
        : itemDateStr;
      const itemDate = new Date(normalizedDate);

      if (filters?.fromDate) {
        if (itemDate < new Date(filters.fromDate)) return false;
      }
      if (filters?.toDate) {
        if (itemDate > new Date(filters.toDate)) return false;
      }
    } else if (filters?.fromDate || filters?.toDate) {
      // If filter is set but no date field exists on item, decide whether to show it
      // For now, we'll hide it to be safe, or show if user didn't specify date
      // But typically all items should have a date.
    }

    return true;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Mobile View - Enhanced OrderToPayment Style */}
      <div className="md:hidden flex flex-col gap-2 p-2 overflow-y-auto flex-1 bg-slate-50/50 pb-2">
        {paginatedData.map((item, idx) => (
          <div 
            key={item.id || idx} 
            onClick={() => onAction && onAction(item)}
            className="bg-white rounded-lg border border-sky-50 shadow-[0_2px_10px_-4px_rgba(79,70,229,0.1)] p-1.5 relative flex flex-col gap-1 transition-all active:scale-[0.98] animate-in fade-in slide-in-from-bottom-2 duration-200"
          >
            <div className="flex justify-between items-center mb-0">
              <div className="flex items-center gap-1.5">
                <div className="flex flex-col">
                  <span className="text-[8px] font-medium text-gray-400 uppercase tracking-widest block leading-none mb-0.5">
                    {item.jobId || item.jobCardNumber || 'JOB-ID'}
                  </span>
                  <h3 className="font-bold text-gray-900 text-[11px] uppercase tracking-tight leading-none mt-[2px] max-w-[180px] truncate">
                    {item.client || item.projectName || 'Internal Project'}
                  </h3>
                </div>
              </div>
              <div className="flex flex-col items-end gap-[1px]">
                <div className="bg-sky-100/80 text-sky-700 px-1 py-[1.5px] rounded text-[7px] font-bold tracking-widest uppercase leading-none">
                  {item.jobGenre || item.type || 'Standard'}
                </div>
                {onAction && (
                  <div className="text-sky-500 mt-1 flex items-center gap-1">
                    <span className="text-[7px] font-bold uppercase tracking-tighter opacity-70">Action</span>
                    {ActionIcon ? <ActionIcon size={11} /> : <Settings size={11} />}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gradient-to-r from-slate-50 to-indigo-50/30 rounded p-1.5 border border-slate-100">
              <div className="flex items-center gap-1 mb-1 border-b border-slate-200/60 pb-1">
                <Calendar size={9} className="text-sky-400" />
                <span className="text-[9px] font-medium text-slate-700 tracking-tight leading-none">
                  {item.jobDate || item.createdDate || item.timestamp?.split(' ')[0] || 'TBD'}
                </span>
                <span className="text-[8px] text-slate-400 font-medium ml-auto tracking-wider leading-none uppercase">
                  PID: {item.projectId || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1 max-w-[50%]">
                  <User size={9} className="text-sky-400" />
                  <span className="text-slate-600 text-[9px] font-medium truncate">
                    {item.pocName || item.salesExecutive || item.editorName || 'Team'}
                  </span>
                </div>
                <div className="flex items-center gap-1 max-w-[45%]">
                  <MapPin size={9} className="text-sky-400" />
                  <span className="text-slate-600 text-[9px] font-medium truncate">
                    {item.jobCity || item.currentStage || 'Remote'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredData.length === 0 && (
          <div className="p-8 text-center text-slate-500 bg-white rounded-xl border border-slate-100 shadow-sm text-[11px] font-bold">
            No entries found matching filters.
          </div>
        )}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto overflow-y-auto flex-1 min-h-0 scrollbar-hide">
        <table className="w-full min-w-[max-content] relative border-separate border-spacing-0">
          <thead className="bg-slate-50 sticky top-0 z-10">
            <tr>
              {onAction && (
                <th className="px-4 py-3 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 bg-slate-50/90 backdrop-blur-md">Action</th>
              )}
              {columns.map((col, idx) => (
                <th key={idx} className="px-4 py-3 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 bg-slate-50/90 backdrop-blur-md">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {paginatedData.map((row, rowIndex) => (
              <tr key={row.id || rowIndex} className="hover:bg-sky-50/30 transition-colors group">
                {onAction && (
                  <td className="px-4 py-2 text-center whitespace-nowrap">
                    <button 
                      onClick={() => onAction(row)}
                      className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-sm active:scale-95 transition-all flex items-center justify-center gap-1.5 mx-auto opacity-90 group-hover:opacity-100"
                    >
                      {ActionIcon && <ActionIcon size={14} />}
                      {actionLabel}
                    </button>
                  </td>
                )}
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className={`px-4 py-2 text-center text-[12px] whitespace-nowrap ${col.key === 'jobId' ? 'text-slate-900 font-bold' : 'text-slate-600'}`}>
                    {row[col.key] || '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer & Pagination Controls */}
      <div className="px-4 py-2 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <select
            value={itemsPerPage}
            onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
            className="border border-slate-200 rounded-lg px-2 py-1 text-[11px] font-bold bg-white outline-none focus:ring-2 focus:ring-sky-500 shadow-sm"
          >
            {[10, 15, 20, 50, 100].map(size => (
              <option key={size} value={size}>{size} per page</option>
            ))}
          </select>
          <span className="text-[11px] text-slate-500 font-bold">
            {filteredData.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}-{Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1.5 border border-slate-200 rounded-lg bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-all text-sky-600 shadow-sm"
          >
            <ChevronLeft size={16} strokeWidth={2.5} />
          </button>
          <div className="text-[11px] font-bold text-slate-600 px-2 min-w-[80px] text-center">
            Pg {currentPage}/{totalPages || 1}
          </div>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="p-1.5 border border-slate-200 rounded-lg bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-all text-sky-600 shadow-sm"
          >
            <ChevronRight size={16} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PMSTable;
