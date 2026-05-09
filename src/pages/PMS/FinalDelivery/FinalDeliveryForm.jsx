import React, { useState, useEffect } from 'react';
import PMSModal from '../common/PMSModal';
import { Package, Link2, CheckCircle2, User, Star, MessageSquare, AlertCircle, Smile, Meh, Frown } from 'lucide-react';

const FinalDeliveryForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    finalLinkShared: 'No',
    finalLinkURL: '',
    allDeliverablesShared: 'No',
    clientReviewProduct: 'Good',
    googleReview: 'No',
    fullJobClosure: 'Pending',
    finalMemberAssigned: '',
    opsRemarks9: '',
    deliveryFinalStatus: 'Pending'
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
      isOpen={isOpen} onClose={onClose} title="Project Final Delivery" rowData={rowData} onSave={handleSave}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Package size={12} className="text-sky-500" /> Assets Dispatched
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Yes', 'No'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, finalLinkShared: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.finalLinkShared === opt
                      ? 'bg-white text-sky-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {opt === 'Yes' ? 'Sent' : 'Pending'}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <CheckCircle2 size={12} className="text-sky-500" /> Handover Complete
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Yes', 'No'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, allDeliverablesShared: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.allDeliverablesShared === opt
                      ? 'bg-white text-sky-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {opt === 'Yes' ? 'Full' : 'Partial'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <Link2 size={12} className="text-sky-500" /> Download URL
          </label>
          <input 
            type="text"
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
            value={formData.finalLinkURL}
            onChange={(e) => setFormData({ ...formData, finalLinkURL: e.target.value })}
            placeholder="https://..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Smile size={12} className="text-sky-500" /> Satisfaction
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Good', 'Average', 'Bad'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, clientReviewProduct: opt })}
                  className={`flex-1 py-1 text-[9px] font-bold rounded-md transition-all ${
                    formData.clientReviewProduct === opt
                      ? opt === 'Good' ? 'bg-white text-emerald-600 shadow-sm' : opt === 'Bad' ? 'bg-white text-rose-600 shadow-sm' : 'bg-white text-amber-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Star size={12} className="text-sky-500" /> Public Review
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Yes', 'No'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, googleReview: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.googleReview === opt
                      ? 'bg-white text-sky-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {opt === 'Yes' ? 'Received' : 'Pending'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Package size={12} className="text-sky-500" /> Job Closure
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Closed', 'Pending'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, fullJobClosure: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.fullJobClosure === opt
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
              <User size={12} className="text-sky-500" /> Representative
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.finalMemberAssigned}
              onChange={(e) => setFormData({ ...formData, finalMemberAssigned: e.target.value })}
              placeholder="Name"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider text-sky-600">
            <CheckCircle2 size={12} className="text-sky-500" /> Final Outcome
          </label>
          <div className="flex bg-slate-100 p-0.5 rounded-lg">
            {['Delivered', 'Pending'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFormData({ ...formData, deliveryFinalStatus: opt })}
                className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                  formData.deliveryFinalStatus === opt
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
            <MessageSquare size={12} className="text-sky-500" /> Closure Remarks
          </label>
          <textarea 
            rows="2"
            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm resize-none font-medium"
            value={formData.opsRemarks9}
            onChange={(e) => setFormData({ ...formData, opsRemarks9: e.target.value })}
            placeholder="Final closure notes..."
          />
        </div>
      </div>
    </PMSModal>
  );
};

export default FinalDeliveryForm;
