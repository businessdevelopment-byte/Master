import React from 'react';
import { X, Save } from 'lucide-react';

const PMSModal = ({ isOpen, onClose, title, rowData, children, onSave }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px] animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden border border-gray-200 animate-in zoom-in-95 duration-200">
        
        {/* Fixed Header */}
        <div className="bg-sky-600 px-5 py-3.5 flex justify-between items-center flex-shrink-0">
          <div>
            <h3 className="text-white font-bold text-base leading-none">{title}</h3>
            {rowData?.jobId && (
              <p className="text-sky-100 text-[10px] mt-1 opacity-90 font-medium tracking-wide uppercase">
                Job ID: {rowData.jobId} • {rowData.projectId || 'N/A'}
              </p>
            )}
          </div>
          <button 
            onClick={onClose} 
            className="text-white/80 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-full"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto flex-1 custom-scrollbar">
          {/* Summary Info Card - Compact & Clean */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 grid grid-cols-2 gap-3 mb-5">
            <div>
              <label className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mb-0.5 block">Client / System</label>
              <p className="text-slate-900 font-semibold text-xs truncate">{rowData?.client || rowData?.name || 'V-SNAP INTERNAL'}</p>
            </div>
            <div>
              <label className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mb-0.5 block">Category / Type</label>
              <p className="text-slate-900 font-semibold text-xs truncate">{rowData?.jobGenre || rowData?.type || 'Standard'}</p>
            </div>
          </div>

          <div className="space-y-5">
            {children}
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="bg-slate-50 p-4 flex gap-3 border-t border-slate-100 flex-shrink-0">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-slate-200 text-slate-600 font-bold text-xs rounded-lg hover:bg-white transition-all active:scale-95"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            className="flex-[2] px-4 py-2 bg-sky-600 text-white font-bold text-xs rounded-lg hover:bg-sky-700 shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Save size={16} />
            Save System Updates
          </button>
        </div>
      </div>
    </div>
  );
};

export default PMSModal;
