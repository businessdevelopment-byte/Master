import React, { useState, useEffect } from 'react';
import PMSModal from '../../PMS/common/PMSModal';

const InfluencerVideoForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    videoReceiveStatus: '',
    videoLink: '',
    videoFileUpload: '',
    checkedBy: '',
    checkStatus: '',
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
      isOpen={isOpen} onClose={onClose} title="Influencer Video Check" rowData={rowData} onSave={handleSave}
    >
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">Video Receive Status</label>
          <select className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.videoReceiveStatus} onChange={(e) => setFormData({...formData, videoReceiveStatus: e.target.value})}>
            <option value="Pending">Pending</option>
            <option value="Received">Received</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">Checked By</label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.checkedBy} onChange={(e) => setFormData({...formData, checkedBy: e.target.value})} />
        </div>
        <div>
          <label className="text-[10px] text-slate-600 font-bold mb-1 block uppercase tracking-wider">Check Status</label>
          <select className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none" value={formData.checkStatus} onChange={(e) => setFormData({...formData, checkStatus: e.target.value})}>
            <option value="Pending">Pending</option>
            <option value="Passed">Passed</option>
            <option value="Failed">Failed</option>
          </select>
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

export default InfluencerVideoForm;
