import React, { useState } from 'react';
import { X, Save, CheckCircle2, User, Phone, DollarSign, ExternalLink } from 'lucide-react';

const FinalApprovalForm = ({ isOpen, onClose, rowData }) => {
  const [selectedOption, setSelectedOption] = useState('1');
  const [approvalRemarks, setApprovalRemarks] = useState('');
  const [paymentTerms, setPaymentTerms] = useState('');

  if (!isOpen) return null;

  const options = [
    { id: '1', name: rowData?.photographer1Name, contact: rowData?.photographer1Contact, rate: rowData?.rate1, link: rowData?.socialLink1, remarks: rowData?.photographer1Remarks },
    { id: '2', name: rowData?.photographer2Name, contact: rowData?.photographer2Contact, rate: rowData?.rate2, link: rowData?.socialLink2, remarks: rowData?.photographer2Remarks },
    { id: '3', name: rowData?.photographer3Name, contact: rowData?.photographer3Contact, rate: rowData?.rate3, link: rowData?.socialLink3, remarks: rowData?.photographer3Remarks },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] md:max-h-[85vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Fixed Header */}
        <div className="bg-sky-600 px-5 py-3.5 flex justify-between items-center flex-shrink-0">
          <div>
            <h3 className="text-white font-bold text-base leading-none">Final Photographer Approval</h3>
            <p className="text-sky-100 text-[10px] mt-1 opacity-90">Job ID: {rowData?.jobId} | Select the final photographer for this shoot</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white p-1.5 hover:bg-white/10 rounded-full transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 custom-scrollbar space-y-5">
          {/* Info Card */}
          <div className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div><label className="text-[9px] font-bold text-slate-500 uppercase">Client</label><p className="text-[11px] font-bold text-slate-800 truncate">{rowData?.client}</p></div>
            <div><label className="text-[9px] font-bold text-slate-500 uppercase">Date</label><p className="text-[11px] font-bold text-slate-800">{rowData?.jobDate}</p></div>
            <div><label className="text-[9px] font-bold text-slate-500 uppercase">City</label><p className="text-[11px] font-bold text-slate-800">{rowData?.jobCity}</p></div>
            <div><label className="text-[9px] font-bold text-slate-500 uppercase">Venue</label><p className="text-[11px] font-bold text-slate-800 truncate">{rowData?.venue}</p></div>
          </div>

          {/* Selection Area */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <span className="w-1 h-3 bg-sky-600 rounded-full"></span>
              Compare & Select Photographer
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {options.map((opt) => (
                <div 
                  key={opt.id}
                  onClick={() => setSelectedOption(opt.id)}
                  className={`relative p-3 rounded-xl border-2 transition-all cursor-pointer ${
                    selectedOption === opt.id 
                      ? 'border-sky-600 bg-sky-50/50 ring-4 ring-sky-50/50' 
                      : 'border-slate-100 bg-white hover:border-slate-200'
                  }`}
                >
                  {selectedOption === opt.id && (
                    <div className="absolute -top-1.5 -right-1.5 bg-sky-600 text-white rounded-full p-0.5 shadow-lg">
                      <CheckCircle2 size={14} />
                    </div>
                  )}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5">
                      <User size={12} className="text-slate-400" />
                      <span className="text-[11px] font-bold text-slate-900 truncate">{opt.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone size={12} className="text-slate-400" />
                      <span className="text-[10px] text-slate-600">{opt.contact}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <DollarSign size={12} className="text-sky-600" />
                      <span className="text-[11px] font-bold text-sky-700">₹{opt.rate}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ExternalLink size={12} className="text-sky-500" />
                      <span className="text-[9px] text-sky-600 underline truncate">{opt.link}</span>
                    </div>
                    <div className="pt-1.5 border-t border-slate-100/50">
                      <p className="text-[9px] text-slate-500 italic line-clamp-2 leading-relaxed">"{opt.remarks}"</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Final Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-600 uppercase">Payment Terms</label>
              <input 
                type="text" 
                className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                placeholder="e.g. 50% Advance"
                value={paymentTerms}
                onChange={e => setPaymentTerms(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-600 uppercase">Final Approval Remarks</label>
              <textarea 
                className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 resize-none"
                placeholder="Selection rationale..."
                rows="2"
                value={approvalRemarks}
                onChange={e => setApprovalRemarks(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex gap-3 flex-shrink-0">
          <button onClick={onClose} className="flex-1 px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-white transition-all active:scale-95">Cancel</button>
          <button 
            onClick={() => { 
              const selected = options.find(o => o.id === selectedOption);
              console.log('Final Approval:', { selected, approvalRemarks, paymentTerms }); 
              onClose(); 
            }} 
            className="flex-[2] px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-100 hover:bg-sky-700 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Save size={16} />
            Finalize Selection
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinalApprovalForm;
