import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const StoryBriefingHistory = ({ filters }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  const data = useMemo(() => Array.from({ length: 40 }).map((_, i) => {
    const globalIndex = i + 550; 
    return {
      id: `sb-h-${i}`,
      jobId: `JOB-${String(globalIndex + 1).padStart(3, '0')}`,
      projectId: `PID-${String(Math.floor(globalIndex / 2) + 1).padStart(3, '0')}`,
      client: `Client ${globalIndex + 1}`,
      jobGenre: globalIndex % 2 === 0 ? 'Cinematic Wedding' : 'Documentary Pre-Wedding',
      jobDate: `28/05/2026`,
      briefingMode1: 'Zoom Call',
      storyTheme: 'Royal & Classic',
      shootStyle: 'Candid & Traditional',
      keyMoments: 'Varmala, Pheras, Entry',
      referenceLink1: 'https://youtube.com/example',
      outfitsBride: 'Lehenga, Saree, Gown',
      outfitsGroom: 'Sherwani, Suit, Kurta',
      videoEditingStyle: 'Lyrical Cinematic',
      finalBriefStatus: 'Approved'
    };
  }), []);

  const filteredData = useMemo(() => {
    return data.filter(item => {
      const searchStr = `${item.jobId} ${item.client} ${item.storyTheme}`.toLowerCase();
      if (filters.searchQuery && !searchStr.includes(filters.searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [data, filters.searchQuery]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-x-auto overflow-y-auto min-h-0 custom-scrollbar">
        <table className="w-full min-w-[max-content] relative text-center border-separate border-spacing-0">
          <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Job Id</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Project Id</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Client</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Job Genre</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">Job Date</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Briefing Mode</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Theme / Vision</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Shoot Style</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Key Moments</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Outfits (Bride)</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Outfits (Groom)</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Editing Style</th>
              <th className="px-4 py-3 text-sm font-semibold text-sky-700 whitespace-nowrap">Brief Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item) => (
              <tr key={item.id} className="border-b border-gray-100 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-2.5 text-sm text-gray-900 font-bold whitespace-nowrap">{item.jobId}</td>
                <td className="px-4 py-2.5 text-sm text-gray-700 whitespace-nowrap">{item.projectId}</td>
                <td className="px-4 py-2.5 text-sm text-gray-700 whitespace-nowrap font-medium">{item.client}</td>
                <td className="px-4 py-2.5 text-sm text-gray-700 whitespace-nowrap">{item.jobGenre}</td>
                <td className="px-4 py-2.5 text-sm text-gray-700 whitespace-nowrap">{item.jobDate}</td>
                <td className="px-4 py-2.5 text-sm text-sky-600 font-medium whitespace-nowrap">{item.briefingMode1}</td>
                <td className="px-4 py-2.5 text-sm text-gray-700 whitespace-nowrap">{item.storyTheme}</td>
                <td className="px-4 py-2.5 text-sm text-gray-700 whitespace-nowrap">{item.shootStyle}</td>
                <td className="px-4 py-2.5 text-sm text-gray-600 max-w-xs truncate">{item.keyMoments}</td>
                <td className="px-4 py-2.5 text-sm text-gray-600 truncate max-w-[120px]">{item.outfitsBride}</td>
                <td className="px-4 py-2.5 text-sm text-gray-600 truncate max-w-[120px]">{item.outfitsGroom}</td>
                <td className="px-4 py-2.5 text-sm text-gray-700 whitespace-nowrap">{item.videoEditingStyle}</td>
                <td className="px-4 py-2.5 text-sm whitespace-nowrap font-bold text-green-700 bg-green-50/50">{item.finalBriefStatus}</td>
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

export default StoryBriefingHistory;
