import React, { useState, useEffect } from 'react';
import PMSModal from '../../PMS/common/PMSModal';

const EditingForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    editingStatus: '',
    videoLink: '',
    videoFileUpload: '',
    assignedEditor: '',
    editingSoftware: '',
    remarks: '',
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
      isOpen={isOpen} onClose={onClose} title="Editing Update" rowData={rowData} onSave={handleSave}
    >
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">Editing Status</label>
          <select className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.editingStatus} onChange={(e) => setFormData({...formData, editingStatus: e.target.value})}>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">Assigned Editor</label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.assignedEditor} onChange={(e) => setFormData({...formData, assignedEditor: e.target.value})} />
        </div>
        <div>
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">Editing Software</label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.editingSoftware} onChange={(e) => setFormData({...formData, editingSoftware: e.target.value})} />
        </div>
        <div className="col-span-2">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">Video Link</label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.videoLink} onChange={(e) => setFormData({...formData, videoLink: e.target.value})} />
        </div>
        <div className="col-span-2">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">Video File Upload</label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.videoFileUpload} onChange={(e) => setFormData({...formData, videoFileUpload: e.target.value})} />
        </div>
        <div>
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">Priority</label>
          <select className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.priority} onChange={(e) => setFormData({...formData, priority: e.target.value})}>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">Status</label>
          <select className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
        <div className="col-span-2">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">Remarks</label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.remarks} onChange={(e) => setFormData({...formData, remarks: e.target.value})} />
        </div>
      </div>
    </PMSModal>
  );
};

export default EditingForm;
