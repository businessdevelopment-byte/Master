import React, { useState } from 'react';
import { X, Save, Calendar, MapPin, User, Phone, CheckCircle2, Circle } from 'lucide-react';

const ReConfirmationform = ({ isOpen, onClose, rowData }) => {
  const [formData, setFormData] = useState({
    venue: '',
    confirmedDate: '',
    confirmationStatus: 'No',
    moodboardRequired: 'No',
    remarks: ''
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Fixed Header */}
        <div className="bg-sky-600 px-5 py-3.5 flex justify-between items-center flex-shrink-0">
          <div>
            <h3 className="text-white font-bold text-base leading-none">Re-Confirmation Form</h3>
            <p className="text-sky-100 text-[10px] mt-1 opacity-90">Confirm details for Job ID: {rowData?.jobId}</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-full">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto flex-1 custom-scrollbar">
          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <label className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mb-0.5 block">Project ID</label>
              <p className="text-slate-900 font-semibold text-xs">{rowData?.projectId}</p>
            </div>
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <label className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mb-0.5 block">POC Name</label>
              <p className="text-slate-900 font-semibold text-xs truncate">{rowData?.pocName}</p>
            </div>
            <div className="col-span-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <label className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mb-0.5 block">POC Contact</label>
              <p className="text-slate-900 font-semibold text-xs">{rowData?.pocContact}</p>
            </div>
          </div>

          <div className="space-y-3.5">
            <div>
              <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5">
                <MapPin size={12} className="text-sky-500" /> Venue
              </label>
              <input
                type="text"
                placeholder="Enter venue address"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm"
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5">
                <Calendar size={12} className="text-sky-500" /> Confirmed Date
              </label>
              <input
                type="date"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm"
                value={formData.confirmedDate}
                onChange={(e) => setFormData({ ...formData, confirmedDate: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-slate-600 font-bold mb-1.5 block">Status</label>
                <div className="flex bg-slate-100 p-0.5 rounded-lg">
                  {['Yes', 'No'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setFormData({ ...formData, confirmationStatus: opt })}
                      className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                        formData.confirmationStatus === opt
                          ? 'bg-white text-sky-700 shadow-sm'
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-600 font-bold mb-1.5 block">Moodboard</label>
                <div className="flex bg-slate-100 p-0.5 rounded-lg">
                  {['Yes', 'No'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setFormData({ ...formData, moodboardRequired: opt })}
                      className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                        formData.moodboardRequired === opt
                          ? 'bg-white text-sky-700 shadow-sm'
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] text-slate-600 font-bold mb-1 block">Remarks</label>
              <textarea
                rows="2"
                placeholder="Any additional notes..."
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm resize-none"
                value={formData.remarks}
                onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
              ></textarea>
            </div>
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
            onClick={() => {
              console.log('Saved:', formData);
              onClose();
            }}
            className="flex-[2] px-4 py-2 bg-sky-600 text-white font-bold text-xs rounded-lg hover:bg-sky-700 shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Save size={14} />
            Save Confirmation
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReConfirmationform;
