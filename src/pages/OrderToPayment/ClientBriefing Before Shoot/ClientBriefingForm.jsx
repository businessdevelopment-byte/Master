import React, { useState } from 'react';
import { X, Save, MessageCircle, Calendar, CheckSquare, Clock, FileText, MessageSquare } from 'lucide-react';

const ClientBriefingForm = ({ isOpen, onClose, rowData }) => {
  const [formData, setFormData] = useState({
    briefingMode2: 'WhatsApp Call',
    clientAvailability: 'Confirmed',
    timelineExplained: 'Yes',
    deliverablesExplained: 'Yes',
    clientConfirmationStatus: 'Confirmed',
    briefingRemarks1: ''
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] md:max-h-[85vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Fixed Header */}
        <div className="bg-sky-600 px-5 py-3.5 flex justify-between items-center flex-shrink-0">
          <div>
            <h3 className="text-white font-bold text-base leading-none">Client Pre-Shoot Briefing</h3>
            <p className="text-sky-100 text-[10px] mt-1 opacity-90">Job ID: {rowData?.jobId} | Client: {rowData?.client}</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-full">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto flex-1 custom-scrollbar space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <MessageCircle size={12} className="text-sky-500" /> Briefing Mode 2
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.briefingMode2} onChange={e => setFormData({...formData, briefingMode2: e.target.value})}>
                <option>WhatsApp Call</option>
                <option>Phone Call</option>
                <option>Zoom Call</option>
                <option>Physical Meeting</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Calendar size={12} className="text-sky-500" /> Availability Confirmed
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.clientAvailability} onChange={e => setFormData({...formData, clientAvailability: e.target.value})}>
                <option>Confirmed</option>
                <option>Tentative</option>
                <option>Rescheduled</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Clock size={12} className="text-sky-500" /> Shoot Timeline Explained
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.timelineExplained} onChange={e => setFormData({...formData, timelineExplained: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <FileText size={12} className="text-sky-500" /> Deliverables Explained
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.deliverablesExplained} onChange={e => setFormData({...formData, deliverablesExplained: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <CheckSquare size={12} className="text-sky-500" /> Client Confirmation Status
            </label>
            <select className="w-full bg-sky-50 border border-sky-200 text-sky-700 rounded-lg px-3 py-2 text-xs outline-none font-bold" value={formData.clientConfirmationStatus} onChange={e => setFormData({...formData, clientConfirmationStatus: e.target.value})}>
              <option>Confirmed</option>
              <option>Pending</option>
              <option>Awaited</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare size={12} className="text-sky-500" /> Briefing Remarks1
            </label>
            <textarea rows="3" placeholder="Any special notes from the briefing..." className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20 resize-none shadow-sm" value={formData.briefingRemarks1} onChange={e => setFormData({...formData, briefingRemarks1: e.target.value})}></textarea>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex gap-3 flex-shrink-0">
          <button onClick={onClose} className="flex-1 px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-white transition-all active:scale-95">Cancel</button>
          <button onClick={() => { console.log('Saved Client Briefing:', formData); onClose(); }} className="flex-[2] px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-100 hover:bg-sky-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save size={16} />
            Complete Briefing
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClientBriefingForm;
