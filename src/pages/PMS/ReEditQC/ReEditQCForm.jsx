import React, { useState, useEffect } from 'react';
import PMSModal from '../common/PMSModal';
import { User, Star, AlertCircle, CheckCircle2, MessageSquare, RefreshCw, UserCheck } from 'lucide-react';

const ReEditQCForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    reEditQCDoneBy: '',
    reEditQCRating: '5',
    reEditQCApproval: 'Approved',
    reEditIssuesFound: '',
    reEditQCFeedback: '',
    sentBackReEdit2: 'No',
    reEditQCStatus: 'Approved',
    finalNumEdits2: '',
    finalClientApproval2: 'Yes',
    opsRemarks6: ''
  });

  useEffect(() => {
    if (rowData) {
      setFormData(prev => ({ ...prev, ...rowData }));
    }
  }, [rowData]);

  const handleSave = () => {
    onSave(formData);
  };

  return (
    <PMSModal 
      isOpen={isOpen} onClose={onClose} title="Re-Edit Quality Check" rowData={rowData} onSave={handleSave}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <User size={12} className="text-sky-500" /> QC Done By
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.reEditQCDoneBy}
              onChange={(e) => setFormData({ ...formData, reEditQCDoneBy: e.target.value })}
              placeholder="Name"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Star size={12} className="text-sky-500" /> QC Rating
            </label>
            <input 
              type="number" min="1" max="5"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.reEditQCRating}
              onChange={(e) => setFormData({ ...formData, reEditQCRating: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider text-sky-600">
              <CheckCircle2 size={12} className="text-sky-500" /> QC Approval
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Approved', 'Rejected'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, reEditQCApproval: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.reEditQCApproval === opt
                      ? opt === 'Approved' ? 'bg-white text-emerald-600 shadow-sm' : 'bg-white text-rose-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <RefreshCw size={12} className="text-sky-500" /> Re-Edit 2 Needed?
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Yes', 'No'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, sentBackReEdit2: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.sentBackReEdit2 === opt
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

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <AlertCircle size={12} className="text-sky-500" /> Issues Found
          </label>
          <input 
            type="text"
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
            value={formData.reEditIssuesFound}
            onChange={(e) => setFormData({ ...formData, reEditIssuesFound: e.target.value })}
            placeholder="List any technical errors..."
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <MessageSquare size={12} className="text-sky-500" /> QC Feedback
          </label>
          <textarea 
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm resize-none h-16 font-medium"
            rows="2"
            value={formData.reEditQCFeedback}
            onChange={(e) => setFormData({ ...formData, reEditQCFeedback: e.target.value })}
            placeholder="Consolidated feedback..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider text-sky-600">
              <CheckCircle2 size={12} className="text-sky-500" /> QC Status
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Approved', 'Pending', 'Rejected'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, reEditQCStatus: opt })}
                  className={`flex-1 py-1 text-[9px] font-bold rounded-md transition-all ${
                    formData.reEditQCStatus === opt
                      ? 'bg-white text-sky-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <RefreshCw size={12} className="text-sky-500" /> Final Edits
            </label>
            <input 
              type="number"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.finalNumEdits2}
              onChange={(e) => setFormData({ ...formData, finalNumEdits2: e.target.value })}
              placeholder="0"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <UserCheck size={12} className="text-sky-500" /> Final Client Approval
          </label>
          <div className="flex bg-slate-100 p-0.5 rounded-lg">
            {['Yes', 'No'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFormData({ ...formData, finalClientApproval2: opt })}
                className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                  formData.finalClientApproval2 === opt
                    ? 'bg-white text-sky-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <MessageSquare size={12} className="text-sky-500" /> Ops Remarks
          </label>
          <input 
            type="text"
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
            value={formData.opsRemarks6}
            onChange={(e) => setFormData({ ...formData, opsRemarks6: e.target.value })}
            placeholder="Internal notes..."
          />
        </div>
      </div>
    </PMSModal>
  );
};

export default ReEditQCForm;
