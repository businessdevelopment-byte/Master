import React, { useState, useEffect } from 'react';
import PMSModal from '../common/PMSModal';
import { AlertCircle, FilePlus, Key, MessageSquare, CheckCircle2, History } from 'lucide-react';

const ReshootForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    reshootReason: '',
    newJobCreated: 'No',
    newJobId: '',
    opsRemarks4: ''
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
      isOpen={isOpen} onClose={onClose} title="Reshoot Initiation" rowData={rowData} onSave={handleSave}
    >
      <div className="space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <History size={12} className="text-rose-500" /> Reshoot Reason
          </label>
          <textarea 
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm resize-none h-20 font-medium"
            rows="2"
            value={formData.reshootReason}
            onChange={(e) => setFormData({ ...formData, reshootReason: e.target.value })}
            placeholder="Why is a reshoot required?"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider text-sky-600">
            <FilePlus size={12} className="text-sky-500" /> New Job Created?
          </label>
          <div className="flex bg-slate-100 p-0.5 rounded-lg">
            {['Yes', 'No'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFormData({ ...formData, newJobCreated: opt })}
                className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                  formData.newJobCreated === opt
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
            <Key size={12} className="text-sky-500" /> New Job ID
          </label>
          <input 
            type="text"
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
            value={formData.newJobId}
            onChange={(e) => setFormData({ ...formData, newJobId: e.target.value })}
            placeholder="JCD-..."
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <MessageSquare size={12} className="text-sky-500" /> Ops Remarks
          </label>
          <input 
            type="text"
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
            value={formData.opsRemarks4}
            onChange={(e) => setFormData({ ...formData, opsRemarks4: e.target.value })}
            placeholder="Internal coordination notes..."
          />
        </div>
      </div>
    </PMSModal>
  );
};

export default ReshootForm;
