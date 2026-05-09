import React, { useState, useEffect } from 'react';
import PMSModal from '../../PMS/common/PMSModal';

const EditingQCForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    qcStatus: '',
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
      isOpen={isOpen} onClose={onClose} title="Editing QC Update" rowData={rowData} onSave={handleSave}
    >
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">QC Status</label>
          <select className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.qcStatus} onChange={(e) => setFormData({...formData, qcStatus: e.target.value})}>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">QC Done By</label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.qcDoneBy} onChange={(e) => setFormData({...formData, qcDoneBy: e.target.value})} />
        </div>
        <div>
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">QC Rating</label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.qcRating} onChange={(e) => setFormData({...formData, qcRating: e.target.value})} />
        </div>
        <div className="col-span-2">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">QC Feedback</label>
          <textarea className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none h-20" value={formData.qcFeedback} onChange={(e) => setFormData({...formData, qcFeedback: e.target.value})} />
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
      </div>
    </PMSModal>
  );
};

export default EditingQCForm;
