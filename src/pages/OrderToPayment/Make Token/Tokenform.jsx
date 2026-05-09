import React, { useState } from 'react';
import { X, Save, DollarSign, CreditCard, Calendar, FileText, MessageSquare, Image, RefreshCcw } from 'lucide-react';

const Tokenform = ({ isOpen, onClose, rowData }) => {
  const [formData, setFormData] = useState({
    tokenAmount: '',
    paymentMode: 'UPI',
    paymentPaidDate: '',
    receiptNumber: '',
    paymentRemarks: '',
    paymentScreenshot: null,
    paymentAgain: 'No',
    remarks: ''
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] md:max-h-[85vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Fixed Header */}
        <div className="bg-emerald-600 px-5 py-3.5 flex justify-between items-center flex-shrink-0">
          <div>
            <h3 className="text-white font-bold text-base leading-none">Make Token Payment</h3>
            <p className="text-emerald-50 text-[10px] mt-1 opacity-90">Processing payment for Job ID: {rowData?.jobId}</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-full">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto flex-1 custom-scrollbar space-y-4">
          {/* Summary Info */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 grid grid-cols-2 gap-4">
            <div>
              <label className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mb-0.5 block">Client</label>
              <p className="text-slate-900 font-bold text-xs truncate">{rowData?.client}</p>
            </div>
            <div>
              <label className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mb-0.5 block">Photography Cost</label>
              <p className="text-emerald-700 font-bold text-xs">₹{rowData?.photographyCost}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-600 font-bold flex items-center gap-1.5">
                  <DollarSign size={12} className="text-emerald-600" /> Token Amount
                </label>
                <input
                  type="text"
                  placeholder="Enter amount"
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none shadow-sm"
                  value={formData.tokenAmount}
                  onChange={(e) => setFormData({ ...formData, tokenAmount: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-600 font-bold flex items-center gap-1.5">
                  <CreditCard size={12} className="text-emerald-600" /> Payment Mode
                </label>
                <select
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none shadow-sm"
                  value={formData.paymentMode}
                  onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value })}
                >
                  <option value="UPI">UPI (GPay/PhonePe)</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Cash">Cash</option>
                  <option value="Cheque">Cheque</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-600 font-bold flex items-center gap-1.5">
                  <Calendar size={12} className="text-emerald-600" /> Payment Paid Date
                </label>
                <input
                  type="date"
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none shadow-sm"
                  value={formData.paymentPaidDate}
                  onChange={(e) => setFormData({ ...formData, paymentPaidDate: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-600 font-bold flex items-center gap-1.5">
                  <FileText size={12} className="text-emerald-600" /> Receipt Number
                </label>
                <input
                  type="text"
                  placeholder="Reference/Receipt #"
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none shadow-sm"
                  value={formData.receiptNumber}
                  onChange={(e) => setFormData({ ...formData, receiptNumber: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold flex items-center gap-1.5">
                <MessageSquare size={12} className="text-emerald-600" /> Payment Remarks
              </label>
              <textarea
                rows="1"
                placeholder="Notes about this transaction..."
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none shadow-sm resize-none"
                value={formData.paymentRemarks}
                onChange={(e) => setFormData({ ...formData, paymentRemarks: e.target.value })}
              ></textarea>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-600 font-bold flex items-center gap-1.5">
                  <Image size={12} className="text-emerald-600" /> Payment Screenshot
                </label>
                <div className="relative">
                  <input
                    type="file"
                    className="hidden"
                    id="screenshot-upload"
                    onChange={(e) => setFormData({ ...formData, paymentScreenshot: e.target.files[0] })}
                  />
                  <label
                    htmlFor="screenshot-upload"
                    className="flex items-center justify-center gap-2 w-full px-3 py-2 bg-slate-50 border-2 border-dashed border-slate-200 rounded-lg text-[10px] text-slate-500 hover:bg-slate-100 hover:border-emerald-300 cursor-pointer transition-all"
                  >
                    <Image size={14} />
                    {formData.paymentScreenshot ? formData.paymentScreenshot.name : 'Upload Screenshot'}
                  </label>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-600 font-bold flex items-center gap-1.5">
                  <RefreshCcw size={12} className="text-emerald-600" /> Payment Again?
                </label>
                <select
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none shadow-sm"
                  value={formData.paymentAgain}
                  onChange={(e) => setFormData({ ...formData, paymentAgain: e.target.value })}
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold flex items-center gap-1.5">
                <MessageSquare size={12} className="text-emerald-600" /> General Remarks
              </label>
              <textarea
                rows="2"
                placeholder="Additional notes..."
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none shadow-sm resize-none"
                value={formData.remarks}
                onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
              ></textarea>
            </div>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex gap-3 flex-shrink-0">
          <button onClick={onClose} className="flex-1 px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-white transition-all active:scale-95">Cancel</button>
          <button onClick={() => { console.log('Saved Token:', formData); onClose(); }} className="flex-[2] px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save size={16} />
            Save Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tokenform;
