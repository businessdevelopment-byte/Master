import React, { useState, useEffect } from 'react';
import PMSModal from '../../PMS/common/PMSModal';
import { Camera, MapPin, Link2, Calendar, AlertCircle, MessageSquare } from 'lucide-react';

const ShootingForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    shootingStatus: '',
    shootingAttachmentLink: '',
    shootingFileUpload: '',
    shootDate: '',
    shootLocation: '',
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
      isOpen={isOpen} onClose={onClose} title="Shooting Update" rowData={rowData} onSave={handleSave}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Camera size={12} className="text-sky-500" /> Shooting Status
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Pending', 'Completed'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, shootingStatus: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.shootingStatus === opt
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
              <Calendar size={12} className="text-sky-500" /> Shoot Date
            </label>
            <input 
              type="date" 
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm cursor-pointer font-medium" 
              value={formData.shootDate} 
              onChange={(e) => setFormData({...formData, shootDate: e.target.value})} 
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <MapPin size={12} className="text-sky-500" /> Location / Venue
          </label>
          <input 
            type="text" 
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium" 
            value={formData.shootLocation} 
            onChange={(e) => setFormData({...formData, shootLocation: e.target.value})} 
            placeholder="City or venue details"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <Link2 size={12} className="text-sky-500" /> Footage Link
          </label>
          <input 
            type="text" 
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium" 
            value={formData.shootingAttachmentLink} 
            onChange={(e) => setFormData({...formData, shootingAttachmentLink: e.target.value})} 
            placeholder="Cloud storage link"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <Camera size={12} className="text-sky-500" /> Internal Reference
          </label>
          <input 
            type="text" 
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium" 
            value={formData.shootingFileUpload} 
            onChange={(e) => setFormData({...formData, shootingFileUpload: e.target.value})} 
            placeholder="Reference filename"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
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
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider text-sky-600">
              <AlertCircle size={12} className="text-sky-500" /> Current Status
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

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <MessageSquare size={12} className="text-sky-500" /> Field Remarks
          </label>
          <textarea 
            rows="2"
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm resize-none font-medium" 
            value={formData.remarks} 
            onChange={(e) => setFormData({...formData, remarks: e.target.value})} 
            placeholder="Observations from the shoot..."
          />
        </div>
      </div>
    </PMSModal>
  );
};

export default ShootingForm;
