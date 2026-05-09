import React, { useState } from 'react';
import { X, Save, Image, Users, User, Link, CheckSquare, MessageSquare, Calendar, RefreshCcw } from 'lucide-react';

const MoodboardForm = ({ isOpen, onClose, rowData }) => {
  const [formData, setFormData] = useState({
    moodboardRequired: 'Yes',
    moodboardCreatedByTeam: '',
    moodboardCreatedByName: '',
    referenceInputsReceived: 'No',
    referenceLink2: '',
    sharedWithClient: 'No',
    clientFeedbackStatus: 'Awaited',
    revisionCount: '0',
    finalApprovalDate: '',
    finalMoodboardStatus: 'Pending'
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] md:max-h-[85vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Fixed Header */}
        <div className="bg-sky-600 px-5 py-3.5 flex justify-between items-center flex-shrink-0">
          <div>
            <h3 className="text-white font-bold text-base leading-none">Moodboard Creation & Approval</h3>
            <p className="text-sky-100 text-[10px] mt-1 opacity-90">Job ID: {rowData?.jobId} | Client: {rowData?.client}</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-full">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto flex-1 custom-scrollbar space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <CheckSquare size={12} className="text-sky-500" /> Moodboard Required
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.moodboardRequired} onChange={e => setFormData({...formData, moodboardRequired: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Users size={12} className="text-sky-500" /> Creative Team
              </label>
              <input type="text" placeholder="Team Name" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.moodboardCreatedByTeam} onChange={e => setFormData({...formData, moodboardCreatedByTeam: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <User size={12} className="text-sky-500" /> Created By (Name)
              </label>
              <input type="text" placeholder="Member Name" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.moodboardCreatedByName} onChange={e => setFormData({...formData, moodboardCreatedByName: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Link size={12} className="text-sky-500" /> Reference Link 2
              </label>
              <input type="text" placeholder="Moodboard URL" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.referenceLink2} onChange={e => setFormData({...formData, referenceLink2: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare size={12} className="text-sky-500" /> Ref Inputs Received
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.referenceInputsReceived} onChange={e => setFormData({...formData, referenceInputsReceived: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Users size={12} className="text-sky-500" /> Shared with Client
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.sharedWithClient} onChange={e => setFormData({...formData, sharedWithClient: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <RefreshCcw size={12} className="text-sky-500" /> Client Feedback Status
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.clientFeedbackStatus} onChange={e => setFormData({...formData, clientFeedbackStatus: e.target.value})}>
                <option>Awaited</option>
                <option>Approved</option>
                <option>Changes Requested</option>
                <option>Rejected</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <RefreshCcw size={12} className="text-sky-500" /> Revision Count
              </label>
              <input type="number" min="0" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.revisionCount} onChange={e => setFormData({...formData, revisionCount: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Calendar size={12} className="text-sky-500" /> Final Approval Date
              </label>
              <input type="date" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.finalApprovalDate} onChange={e => setFormData({...formData, finalApprovalDate: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <CheckSquare size={12} className="text-sky-500" /> Final Moodboard Status
              </label>
              <select className="w-full bg-sky-50 border border-sky-200 text-sky-700 rounded-lg px-3 py-2 text-xs outline-none font-bold" value={formData.finalMoodboardStatus} onChange={e => setFormData({...formData, finalMoodboardStatus: e.target.value})}>
                <option>Pending</option>
                <option>Approved</option>
                <option>Closed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex gap-3 flex-shrink-0">
          <button onClick={onClose} className="flex-1 px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-white transition-all active:scale-95">Cancel</button>
          <button onClick={() => { console.log('Saved Moodboard:', formData); onClose(); }} className="flex-[2] px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-100 hover:bg-sky-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save size={16} />
            Finalize Moodboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default MoodboardForm;
