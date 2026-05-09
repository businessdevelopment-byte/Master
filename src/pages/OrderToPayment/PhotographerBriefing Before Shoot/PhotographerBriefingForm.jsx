import React, { useState } from 'react';
import { X, Save, MessageCircle, MapPin, Target, List, Clock, User, CheckSquare, MessageSquare } from 'lucide-react';

const PhotographerBriefingForm = ({ isOpen, onClose, rowData }) => {
  const [formData, setFormData] = useState({
    briefingMode: 'Phone Call',
    locationShared: 'Yes',
    expectationShared: 'Yes',
    shotListShared: 'Yes',
    reportingTime: '',
    contactPerson: '',
    photographerConfirmation: 'Yes',
    briefingRemarks2: ''
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] md:max-h-[85vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Fixed Header */}
        <div className="bg-sky-600 px-5 py-3.5 flex justify-between items-center flex-shrink-0">
          <div>
            <h3 className="text-white font-bold text-base leading-none">Photographer Pre-Shoot Briefing</h3>
            <p className="text-sky-100 text-[10px] mt-1 opacity-90">ID: {rowData?.jobId} | Photographer: {rowData?.photographerName}</p>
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
                <MessageCircle size={12} className="text-sky-500" /> Briefing Mode
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.briefingMode} onChange={e => setFormData({...formData, briefingMode: e.target.value})}>
                <option>Phone Call</option>
                <option>WhatsApp</option>
                <option>In Person</option>
                <option>Zoom</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <MapPin size={12} className="text-sky-500" /> Location Shared
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.locationShared} onChange={e => setFormData({...formData, locationShared: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Target size={12} className="text-sky-500" /> Expectations Shared
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.expectationShared} onChange={e => setFormData({...formData, expectationShared: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <List size={12} className="text-sky-500" /> Shot List Shared
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.shotListShared} onChange={e => setFormData({...formData, shotListShared: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Clock size={12} className="text-sky-500" /> Reporting Time
              </label>
              <input type="time" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.reportingTime} onChange={e => setFormData({...formData, reportingTime: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <User size={12} className="text-sky-500" /> Contact Person
              </label>
              <input type="text" placeholder="Name & Mobile" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.contactPerson} onChange={e => setFormData({...formData, contactPerson: e.target.value})} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <CheckSquare size={12} className="text-sky-500" /> Photographer Confirmation
            </label>
            <select className="w-full bg-sky-50 border border-sky-200 text-sky-700 rounded-lg px-3 py-2 text-xs outline-none font-bold" value={formData.photographerConfirmation} onChange={e => setFormData({...formData, photographerConfirmation: e.target.value})}>
              <option>Yes</option>
              <option>No</option>
              <option>Tentative</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare size={12} className="text-sky-500" /> Briefing Remarks2
            </label>
            <textarea rows="2" placeholder="Any additional instructions..." className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20 resize-none shadow-sm" value={formData.briefingRemarks2} onChange={e => setFormData({...formData, briefingRemarks2: e.target.value})}></textarea>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex gap-3 flex-shrink-0">
          <button onClick={onClose} className="flex-1 px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-white transition-all active:scale-95">Cancel</button>
          <button onClick={() => { console.log('Saved Photo Briefing:', formData); onClose(); }} className="flex-[2] px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-100 hover:bg-sky-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save size={16} />
            Complete Briefing
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhotographerBriefingForm;
