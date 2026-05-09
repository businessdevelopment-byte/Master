import React, { useState } from 'react';
import { X, Save, User, Camera, Wrench, DollarSign, CheckSquare, MessageSquare } from 'lucide-react';

const BriefingForm = ({ isOpen, onClose, rowData }) => {
  const [formData, setFormData] = useState({
    assistantPhotographer: '',
    videographerAssigned: '',
    equipmentRequired: '',
    photographyCost: '',
    allotmentConfirmationStatus: 'Pending',
    allotmentRemarks: ''
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] md:max-h-[85vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Fixed Header */}
        <div className="bg-sky-600 px-5 py-3.5 flex justify-between items-center flex-shrink-0">
          <div>
            <h3 className="text-white font-bold text-base leading-none">Photographer Briefing</h3>
            <p className="text-sky-100 text-[10px] mt-1 opacity-90">Briefing details for Job ID: {rowData?.jobId}</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-full">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto flex-1 custom-scrollbar space-y-4">
          {/* Photographer Info */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-between">
            <div>
              <label className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mb-0.5 block">Approved Photographer</label>
              <p className="text-sky-700 font-bold text-sm">{rowData?.approvedPhotographerName}</p>
            </div>
            <div className="text-right">
              <label className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mb-0.5 block">Job Date</label>
              <p className="text-slate-900 font-semibold text-xs">{rowData?.jobDate}</p>
            </div>
          </div>

          <div className="space-y-3.5">
            <div>
              <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5">
                <User size={12} className="text-sky-500" /> Assistant Photographer
              </label>
              <input
                type="text"
                placeholder="Name of assistant"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none"
                value={formData.assistantPhotographer}
                onChange={(e) => setFormData({ ...formData, assistantPhotographer: e.target.value })}
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5">
                <Camera size={12} className="text-sky-500" /> Videographer Assigned
              </label>
              <input
                type="text"
                placeholder="Name of videographer"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none"
                value={formData.videographerAssigned}
                onChange={(e) => setFormData({ ...formData, videographerAssigned: e.target.value })}
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5">
                <Wrench size={12} className="text-sky-500" /> Equipment Required
              </label>
              <textarea
                rows="2"
                placeholder="List required cameras, lenses, lights..."
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none resize-none"
                value={formData.equipmentRequired}
                onChange={(e) => setFormData({ ...formData, equipmentRequired: e.target.value })}
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5">
                  <DollarSign size={12} className="text-sky-500" /> Photography Cost
                </label>
                <input
                  type="text"
                  placeholder="Additional cost"
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none"
                  value={formData.photographyCost}
                  onChange={(e) => setFormData({ ...formData, photographyCost: e.target.value })}
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5">
                  <CheckSquare size={12} className="text-sky-500" /> Status
                </label>
                <select
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none"
                  value={formData.allotmentConfirmationStatus}
                  onChange={(e) => setFormData({ ...formData, allotmentConfirmationStatus: e.target.value })}
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="In Progress">In Progress</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5">
                <MessageSquare size={12} className="text-sky-500" /> Allotment Remarks
              </label>
              <textarea
                rows="2"
                placeholder="Any special instructions or briefing notes..."
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none resize-none"
                value={formData.allotmentRemarks}
                onChange={(e) => setFormData({ ...formData, allotmentRemarks: e.target.value })}
              ></textarea>
            </div>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex gap-3 flex-shrink-0">
          <button onClick={onClose} className="flex-1 px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-white transition-all active:scale-95">Cancel</button>
          <button onClick={() => { console.log('Saved Briefing:', formData); onClose(); }} className="flex-[2] px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-100 hover:bg-sky-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save size={14} />
            Save Briefing
          </button>
        </div>
      </div>
    </div>
  );
};

export default BriefingForm;
