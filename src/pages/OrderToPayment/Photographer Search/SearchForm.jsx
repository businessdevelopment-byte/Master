import React, { useState } from 'react';
import { X, Save, User, Phone, MessageSquare, Link as LinkIcon, DollarSign } from 'lucide-react';

const SearchForm = ({ isOpen, onClose, rowData }) => {
  const [formData, setFormData] = useState({
    p1Name: '', p1Contact: '', p1Rate: '', p1Link: '', p1Remarks: '',
    p2Name: '', p2Contact: '', p2Rate: '', p2Link: '', p2Remarks: '',
    p3Name: '', p3Contact: '', p3Rate: '', p3Link: '', p3Remarks: ''
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] md:max-h-[85vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Fixed Header */}
        <div className="bg-sky-600 px-5 py-3.5 flex justify-between items-center flex-shrink-0">
          <div>
            <h3 className="text-white font-bold text-base leading-none">Photographer Search Options</h3>
            <p className="text-sky-100 text-[10px] mt-1 opacity-90">Job ID: {rowData?.jobId} | Client: {rowData?.client}</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white p-1.5 hover:bg-white/10 rounded-full transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 custom-scrollbar space-y-4">
          {[1, 2, 3].map((num) => (
            <div key={num} className="bg-slate-50 p-3 sm:p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-1">
                <div className="w-5 h-5 bg-sky-600 text-white rounded-full flex items-center justify-center text-[9px] font-bold">{num}</div>
                <h4 className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">Photographer Option {num}</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-500 uppercase">Name</label>
                  <div className="relative">
                    <User size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" placeholder="Full Name" value={formData[`p${num}Name`]} onChange={e => setFormData({...formData, [`p${num}Name`]: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-500 uppercase">Contact No.</label>
                  <div className="relative">
                    <Phone size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" placeholder="Mobile Number" value={formData[`p${num}Contact`]} onChange={e => setFormData({...formData, [`p${num}Contact`]: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-500 uppercase">Rate</label>
                  <div className="relative">
                    <DollarSign size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" placeholder="Expected Rate" value={formData[`p${num}Rate`]} onChange={e => setFormData({...formData, [`p${num}Rate`]: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-500 uppercase">Social Link</label>
                  <div className="relative">
                    <LinkIcon size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" placeholder="Portfolio URL" value={formData[`p${num}Link`]} onChange={e => setFormData({...formData, [`p${num}Link`]: e.target.value})} />
                  </div>
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[9px] font-bold text-slate-500 uppercase">Remarks</label>
                  <textarea className="w-full p-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 resize-none" rows="1" placeholder="Notes..." value={formData[`p${num}Remarks`]} onChange={e => setFormData({...formData, [`p${num}Remarks`]: e.target.value})}></textarea>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Fixed Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex gap-3 flex-shrink-0">
          <button onClick={onClose} className="flex-1 px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-white transition-all active:scale-95">Cancel</button>
          <button onClick={() => { console.log('Saved Search:', formData); onClose(); }} className="flex-[2] px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-100 hover:bg-sky-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save size={14} />
            Save Options
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchForm;
