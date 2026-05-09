import React, { useState } from 'react';
import { X, Save, Send, Users, User, CheckSquare, MessageSquare, RefreshCcw, Calendar, CheckCircle } from 'lucide-react';

const MoodboardDeliveryForm = ({ isOpen, onClose, rowData }) => {
  const [formData, setFormData] = useState({
    deliveryMode: 'WhatsApp & Email',
    deliveredBy: 'Marketing Team',
    deliveredByName: '',
    acknowledgementReceived: 'No',
    feedbackReceived: 'No',
    specialInstructions2: '',
    revisionRequired: 'No',
    finalApprovalReceived: 'No',
    finalApprovalDate: '',
    deliveryStatus: 'Pending'
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] md:max-h-[85vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Fixed Header */}
        <div className="bg-sky-600 px-5 py-3.5 flex justify-between items-center flex-shrink-0">
          <div>
            <h3 className="text-white font-bold text-base leading-none">Moodboard Delivery & Acknowledgement</h3>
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
                <Send size={12} className="text-sky-500" /> Delivery Mode
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.deliveryMode} onChange={e => setFormData({...formData, deliveryMode: e.target.value})}>
                <option>WhatsApp & Email</option>
                <option>Physical Handover</option>
                <option>Cloud Link (Drive/Dropbox)</option>
                <option>Portal Upload</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Users size={12} className="text-sky-500" /> Delivered By
              </label>
              <input type="text" placeholder="Team/Dept Name" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.deliveredBy} onChange={e => setFormData({...formData, deliveredBy: e.target.value})} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <User size={12} className="text-sky-500" /> Delivered By (Name)
            </label>
            <input type="text" placeholder="Member Name" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.deliveredByName} onChange={e => setFormData({...formData, deliveredByName: e.target.value})} />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider">Ack. Received</label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.acknowledgementReceived} onChange={e => setFormData({...formData, acknowledgementReceived: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
                <option>Awaited</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider">Feedback Received</label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.feedbackReceived} onChange={e => setFormData({...formData, feedbackReceived: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
                <option>In Progress</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare size={12} className="text-sky-500" /> Special Client Instructions 2
            </label>
            <textarea rows="2" placeholder="Any specific requirements after delivery..." className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20 resize-none shadow-sm" value={formData.specialInstructions2} onChange={e => setFormData({...formData, specialInstructions2: e.target.value})}></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <RefreshCcw size={12} className="text-sky-500" /> Revision Required
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.revisionRequired} onChange={e => setFormData({...formData, revisionRequired: e.target.value})}>
                <option>No</option>
                <option>Yes (Minor)</option>
                <option>Yes (Major)</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle size={12} className="text-sky-500" /> Final Approval
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.finalApprovalReceived} onChange={e => setFormData({...formData, finalApprovalReceived: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
                <option>Pending</option>
              </select>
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
                <CheckSquare size={12} className="text-sky-500" /> Delivery Status
              </label>
              <select className="w-full bg-sky-50 border border-sky-200 text-sky-700 rounded-lg px-3 py-2 text-xs outline-none font-bold" value={formData.deliveryStatus} onChange={e => setFormData({...formData, deliveryStatus: e.target.value})}>
                <option>Pending</option>
                <option>Delivered</option>
                <option>Closed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex gap-3 flex-shrink-0">
          <button onClick={onClose} className="flex-1 px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-white transition-all active:scale-95">Cancel</button>
          <button onClick={() => { console.log('Saved Delivery:', formData); onClose(); }} className="flex-[2] px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-100 hover:bg-sky-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save size={16} />
            Confirm Delivery
          </button>
        </div>
      </div>
    </div>
  );
};

export default MoodboardDeliveryForm;
