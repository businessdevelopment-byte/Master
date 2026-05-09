import React, { useState, useEffect } from 'react';
import PMSModal from '../common/PMSModal';
import { User, Scissors, Clock, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';

const EditingForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    editingType: 'Photo',
    editorAssigned: '',
    editorAssignedBy: '',
    numCutsDelivered1: '',
    timeConsumption: '',
    numRevisions: '0',
    clientApproval: 'No',
    finalEditingStatus: 'Pending',
    editingRemarks: ''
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
      isOpen={isOpen} onClose={onClose} title="Editing Form" rowData={rowData} onSave={handleSave}
    >
      <div className="space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <Scissors size={12} className="text-sky-500" /> Departmental Task
          </label>
          <select 
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm cursor-pointer font-bold"
            value={formData.editingType}
            onChange={(e) => setFormData({ ...formData, editingType: e.target.value })}
          >
            <option value="Photo">Photography Editing</option>
            <option value="Video">Video Editing (Cuts)</option>
            <option value="Both">Full Media Suite</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <User size={12} className="text-sky-500" /> Lead Editor
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.editorAssigned}
              onChange={(e) => setFormData({ ...formData, editorAssigned: e.target.value })}
              placeholder="Editor Name"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <User size={12} className="text-sky-500" /> Quality Lead
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.editorAssignedBy}
              onChange={(e) => setFormData({ ...formData, editorAssignedBy: e.target.value })}
              placeholder="QC By"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Scissors size={12} className="text-sky-500" /> Units Delivered
            </label>
            <input 
              type="number"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.numCutsDelivered1}
              onChange={(e) => setFormData({ ...formData, numCutsDelivered1: e.target.value })}
              placeholder="0"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Clock size={12} className="text-sky-500" /> Time (HH:MM)
            </label>
            <input 
              type="text"
              placeholder="04:30"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.timeConsumption}
              onChange={(e) => setFormData({ ...formData, timeConsumption: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Clock size={12} className="text-sky-500" /> Revisions
            </label>
            <input 
              type="number"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.numRevisions}
              onChange={(e) => setFormData({ ...formData, numRevisions: e.target.value })}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <CheckCircle2 size={12} className="text-sky-500" /> Client Approval
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Yes', 'No'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, clientApproval: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.clientApproval === opt
                      ? 'bg-white text-sky-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {opt === 'Yes' ? 'Approved' : 'Pending'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider text-sky-600">
            <AlertCircle size={12} className="text-sky-500" /> Production Status
          </label>
          <select 
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm cursor-pointer font-bold text-sky-700"
            value={formData.finalEditingStatus}
            onChange={(e) => setFormData({ ...formData, finalEditingStatus: e.target.value })}
          >
            <option value="Completed">Ready for Delivery</option>
            <option value="Pending">Still Processing</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <MessageSquare size={12} className="text-sky-500" /> Technical Remarks
          </label>
          <textarea 
            rows="2"
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm resize-none font-medium"
            value={formData.editingRemarks}
            onChange={(e) => setFormData({ ...formData, editingRemarks: e.target.value })}
            placeholder="Add specific editing or technical notes..."
          />
        </div>
      </div>
    </PMSModal>
  );
};

export default EditingForm;
