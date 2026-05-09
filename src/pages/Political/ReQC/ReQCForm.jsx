import React, { useState, useEffect } from 'react';
import { CheckCircle2, User, Star, MessageSquare, Link2, FileText, AlertCircle } from 'lucide-react';
import PMSModal from '../../PMS/common/PMSModal';

const ReQCForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    reQCStatus: '',
    qcDoneBy: '',
    qcRating: '',
    qcFeedback: '',
    videoLink: '',
    videoFileUpload: '',
    priority: '',
    status: ''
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
      isOpen={isOpen} onClose={onClose} title="Re-QC Update" rowData={rowData} onSave={handleSave}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <CheckCircle2 size={12} className="text-sky-500" /> Re-QC Status
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Pending', 'Approved', 'Rejected'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, reQCStatus: opt })}
                  className={`flex-1 py-1 text-[9px] font-bold rounded-md transition-all ${
                    formData.reQCStatus === opt
                      ? opt === 'Approved' ? 'bg-white text-emerald-600 shadow-sm' : opt === 'Rejected' ? 'bg-white text-rose-600 shadow-sm' : 'bg-white text-sky-700 shadow-sm'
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
              <User size={12} className="text-sky-500" /> QC Done By
            </label>
            <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.qcDoneBy} onChange={(e) => setFormData({...formData, qcDoneBy: e.target.value})} placeholder="QC Person" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Star size={12} className="text-sky-500" /> QC Rating
            </label>
            <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.qcRating} onChange={(e) => setFormData({...formData, qcRating: e.target.value})} placeholder="e.g. 5/5" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <AlertCircle size={12} className="text-sky-500" /> Priority
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['High', 'Medium', 'Low'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, priority: opt })}
                  className={`flex-1 py-1 text-[9px] font-bold rounded-md transition-all ${
                    formData.priority === opt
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
            <MessageSquare size={12} className="text-sky-500" /> QC Feedback
          </label>
          <textarea className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all resize-none h-16 font-medium" value={formData.qcFeedback} onChange={(e) => setFormData({...formData, qcFeedback: e.target.value})} placeholder="Detailed feedback..." />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <Link2 size={12} className="text-sky-500" /> Video Link
          </label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.videoLink} onChange={(e) => setFormData({...formData, videoLink: e.target.value})} placeholder="https://..." />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <FileText size={12} className="text-sky-500" /> Internal Reference
          </label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.videoFileUpload} onChange={(e) => setFormData({...formData, videoFileUpload: e.target.value})} placeholder="Filename reference" />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider text-sky-600">
            <AlertCircle size={12} className="text-sky-500" /> Workflow Status
          </label>
          <div className="flex bg-slate-100 p-0.5 rounded-lg">
            {['Pending', 'Completed'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFormData({ ...formData, status: opt })}
                className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                  formData.status === opt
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
    </PMSModal>
  );
};

export default ReQCForm;
