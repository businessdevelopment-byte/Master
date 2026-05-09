import React, { useState, useEffect } from 'react';
import PMSModal from '../common/PMSModal';
import { ShieldCheck, Calendar, Send, MessageSquare, CheckCircle2, Share2, Mail, ExternalLink } from 'lucide-react';

const WatermarkForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    watermarkStatus: 'Pending',
    watermarkSharedDate: '',
    deliveryMethod: 'WhatsApp',
    clientReviewWatermark: '',
    opsRemarks7: '',
    deliveryStatus: 'Pending'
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
      isOpen={isOpen} onClose={onClose} title="Watermark Delivery" rowData={rowData} onSave={handleSave}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider text-sky-600">
              <ShieldCheck size={12} className="text-sky-500" /> Watermark Status
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Sent', 'Pending'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, watermarkStatus: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.watermarkStatus === opt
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
              <Calendar size={12} className="text-sky-500" /> Shared Date
            </label>
            <input 
              type="date"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm cursor-pointer font-medium"
              value={formData.watermarkSharedDate}
              onChange={(e) => setFormData({ ...formData, watermarkSharedDate: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <Share2 size={12} className="text-sky-500" /> Method of Delivery
          </label>
          <div className="flex bg-slate-100 p-0.5 rounded-lg">
            {['WhatsApp', 'E-mail', 'Drive'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFormData({ ...formData, deliveryMethod: opt })}
                className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                  formData.deliveryMethod === opt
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
            <MessageSquare size={12} className="text-sky-500" /> Client Review
          </label>
          <textarea 
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm resize-none h-16 font-medium"
            rows="2"
            value={formData.clientReviewWatermark}
            onChange={(e) => setFormData({ ...formData, clientReviewWatermark: e.target.value })}
            placeholder="Feedback on watermarked previews..."
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider text-sky-600">
            <CheckCircle2 size={12} className="text-sky-500" /> Final Status
          </label>
          <div className="flex bg-slate-100 p-0.5 rounded-lg">
            {['Delivered', 'Pending'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFormData({ ...formData, deliveryStatus: opt })}
                className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                  formData.deliveryStatus === opt
                    ? opt === 'Delivered' ? 'bg-white text-emerald-600 shadow-sm' : 'bg-white text-sky-700 shadow-sm'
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
            value={formData.opsRemarks7}
            onChange={(e) => setFormData({ ...formData, opsRemarks7: e.target.value })}
            placeholder="Internal notes..."
          />
        </div>
      </div>
    </PMSModal>
  );
};

export default WatermarkForm;
