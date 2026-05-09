import React, { useState, useEffect } from 'react';
import PMSModal from '../common/PMSModal';
import { MapPin, Info, Send, User, Phone, CheckCircle2, AlertCircle, MessageSquare, Camera, Video, LayoutGrid } from 'lucide-react';

const SalesTeamForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    salesPersonName: '',
    salesCoordinator: '',
    clientPOCName: '',
    clientContact: '',
    shootDate: '',
    shootCity: '',
    shootVenue: '',
    serviceType: 'Photo',
    totalShootValue: '',
    advancePaymentStatus: 'Pending',
    jobSharedWithOps: 'No',
    salesRemarks1: ''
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
      isOpen={isOpen} onClose={onClose} title="Sales Team Dispatch" rowData={rowData} onSave={handleSave}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <User size={12} className="text-sky-500" /> Sales Person
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.salesPersonName}
              onChange={(e) => setFormData({ ...formData, salesPersonName: e.target.value })}
              placeholder="Enter name"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <User size={12} className="text-sky-500" /> Coordinator
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.salesCoordinator}
              onChange={(e) => setFormData({ ...formData, salesCoordinator: e.target.value })}
              placeholder="Enter coordinator"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <User size={12} className="text-sky-500" /> Client POC
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.clientPOCName}
              onChange={(e) => setFormData({ ...formData, clientPOCName: e.target.value })}
              placeholder="POC Name"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Phone size={12} className="text-sky-500" /> Contact
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.clientContact}
              onChange={(e) => setFormData({ ...formData, clientContact: e.target.value })}
              placeholder="Phone number"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <CheckCircle2 size={12} className="text-sky-500" /> Shoot Date
            </label>
            <input 
              type="date"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm cursor-pointer font-medium"
              value={formData.shootDate}
              onChange={(e) => setFormData({ ...formData, shootDate: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <MapPin size={12} className="text-sky-500" /> Shoot City
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.shootCity}
              onChange={(e) => setFormData({ ...formData, shootCity: e.target.value })}
              placeholder="Enter city"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <MapPin size={12} className="text-sky-500" /> Shoot Venue Address
          </label>
          <input 
            type="text"
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
            value={formData.shootVenue}
            onChange={(e) => setFormData({ ...formData, shootVenue: e.target.value })}
            placeholder="Full venue details"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Info size={12} className="text-sky-500" /> Service Type
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Photo', 'Video', 'Both'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, serviceType: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.serviceType === opt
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
              <Info size={12} className="text-sky-500" /> Total Value (₹)
            </label>
            <input 
              type="number"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-bold text-sky-700"
              value={formData.totalShootValue}
              onChange={(e) => setFormData({ ...formData, totalShootValue: e.target.value })}
              placeholder="0.00"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <AlertCircle size={12} className="text-sky-500" /> Advance Received
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Received', 'Pending'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, advancePaymentStatus: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.advancePaymentStatus === opt
                      ? opt === 'Received' ? 'bg-white text-emerald-600 shadow-sm' : 'bg-white text-sky-700 shadow-sm'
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
              <Send size={12} className="text-sky-500" /> Dispatch to Ops
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Yes', 'No'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, jobSharedWithOps: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.jobSharedWithOps === opt
                      ? 'bg-white text-sky-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {opt === 'Yes' ? 'Dispatch' : 'Draft'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <MessageSquare size={12} className="text-sky-500" /> Operational Remarks
          </label>
          <textarea 
            rows="2"
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm resize-none font-medium"
            value={formData.salesRemarks1}
            onChange={(e) => setFormData({ ...formData, salesRemarks1: e.target.value })}
            placeholder="Add any specific instructions for the operations team..."
          />
        </div>
      </div>
    </PMSModal>
  );
};

export default SalesTeamForm;
