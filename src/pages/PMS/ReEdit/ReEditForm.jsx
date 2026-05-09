import React, { useState, useEffect } from 'react';
import PMSModal from '../common/PMSModal';
import { User, RefreshCw, Scissors, Clock, MessageSquare, CheckCircle2, UserPlus } from 'lucide-react';

const ReEditForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    reEditorAssigned: '',
    reAssignedBy: '',
    timeConsumption: '',
    numCutsDelivered2: '',
    finalReEditingStatus: 'Pending',
    reEditRemarks: ''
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
      isOpen={isOpen} onClose={onClose} title="Re-Editing Process" rowData={rowData} onSave={handleSave}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <User size={12} className="text-sky-500" /> Editor Assigned
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.reEditorAssigned}
              onChange={(e) => setFormData({ ...formData, reEditorAssigned: e.target.value })}
              placeholder="Name"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <UserPlus size={12} className="text-sky-500" /> Assigned By
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.reAssignedBy}
              onChange={(e) => setFormData({ ...formData, reAssignedBy: e.target.value })}
              placeholder="Manager"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Clock size={12} className="text-sky-500" /> Time Taken
            </label>
            <input 
              type="text"
              placeholder="HH:MM"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.timeConsumption}
              onChange={(e) => setFormData({ ...formData, timeConsumption: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Scissors size={12} className="text-sky-500" /> Cuts Delivered
            </label>
            <input 
              type="number"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.numCutsDelivered2}
              onChange={(e) => setFormData({ ...formData, numCutsDelivered2: e.target.value })}
              placeholder="0"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider text-sky-600">
            <CheckCircle2 size={12} className="text-sky-500" /> Re-Editing Status
          </label>
          <div className="flex bg-slate-100 p-0.5 rounded-lg">
            {['Pending', 'Completed'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFormData({ ...formData, finalReEditingStatus: opt })}
                className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                  formData.finalReEditingStatus === opt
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
            <MessageSquare size={12} className="text-sky-500" /> Re-Edit Remarks
          </label>
          <input 
            type="text"
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
            value={formData.reEditRemarks}
            onChange={(e) => setFormData({ ...formData, reEditRemarks: e.target.value })}
            placeholder="Notes on changes..."
          />
        </div>
      </div>
    </PMSModal>
  );
};

export default ReEditForm;
