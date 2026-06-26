import React, { useState } from 'react';
import { X, Save, User, Phone, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';
import SearchableSelect from '../../../components/common/SearchableSelect';

const photographers = [
  { name: 'John Doe', phone: '9998887771' },
  { name: 'Jane Smith', phone: '9998887772' },
  { name: 'Rahul Verma', phone: '9998887773' },
  { name: 'Sneha Rao', phone: '9998887774' },
  { name: 'Amit Singh', phone: '9998887775' },
  { name: 'Vikram Mehta', phone: '9998887776' },
  { name: 'Anjali Gupta', phone: '9998887777' },
];

const PhotographerAllotmentForm = ({ isOpen, onClose, rowData }) => {
  const [formData, setFormData] = useState({
    photographerAvailable: 'Yes',
    photographerName: '',
    photographerContact: '',
    remarks2: ''
  });

  const handlePhotographerChange = (name) => {
    const photographer = photographers.find(p => p.name === name);
    setFormData({
      ...formData,
      photographerName: name,
      photographerContact: photographer ? photographer.phone : ''
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Fixed Header */}
        <div className="bg-sky-600 px-5 py-3.5 flex justify-between items-center flex-shrink-0">
          <div>
            <h3 className="text-white font-bold text-base leading-none">Photographer Allotment</h3>
            <p className="text-sky-100 text-[10px] mt-1 opacity-90">Assign photographer for Job ID: {rowData?.jobId}</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-full">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1 custom-scrollbar">
          {/* Info Card */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mb-0.5 block">Venue</label>
              <p className="text-slate-900 font-semibold text-xs truncate">{rowData?.venue || 'N/A'}</p>
            </div>
            <div>
              <label className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mb-0.5 block">Date</label>
              <p className="text-slate-900 font-semibold text-xs">{rowData?.confirmedDate || 'N/A'}</p>
            </div>
          </div>

          <div className="space-y-3.5">
            {/* Availability Toggle */}
            <div>
              <label className="text-[10px] text-slate-600 font-bold mb-1.5 block flex items-center gap-1.5">
                <AlertCircle size={12} className="text-sky-500" /> Existing Photographer Available
              </label>
              <div className="flex bg-slate-100 p-0.5 rounded-lg">
                {['Yes', 'No'].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      const newAvailable = opt;
                      setFormData({ 
                        ...formData, 
                        photographerAvailable: newAvailable,
                        photographerName: newAvailable === 'No' ? '' : formData.photographerName,
                        photographerContact: newAvailable === 'No' ? '' : formData.photographerContact
                      });
                    }}
                    className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                      formData.photographerAvailable === opt
                        ? 'bg-white text-sky-700 shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {formData.photographerAvailable === 'Yes' && (
              <>
                {/* Name Searchable Select */}
                <div>
                  <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5">
                    <User size={12} className="text-sky-500" /> Existing Photographer Name
                  </label>
                  <SearchableSelect
                    value={formData.photographerName}
                    onChange={handlePhotographerChange}
                    options={photographers.map(p => p.name)}
                    placeholder="Select Photographer"
                  />
                </div>

                {/* Contact Input */}
                <div>
                  <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5">
                    <Phone size={12} className="text-sky-500" /> Existing Photographer Contact No.
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter contact number"
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm"
                    value={formData.photographerContact}
                    onChange={(e) => setFormData({ ...formData, photographerContact: e.target.value })}
                  />
                </div>
              </>
            )}

            {/* Remarks 2 */}
            <div>
              <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5">
                <MessageSquare size={12} className="text-sky-500" /> Remarks 2
              </label>
              <textarea
                rows="2"
                placeholder="Additional allotment notes..."
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm resize-none"
                value={formData.remarks2}
                onChange={(e) => setFormData({ ...formData, remarks2: e.target.value })}
              ></textarea>
            </div>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="bg-slate-50 p-4 flex gap-3 border-t border-slate-100 flex-shrink-0">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-slate-200 text-slate-600 font-bold text-xs rounded-lg hover:bg-white transition-all active:scale-95"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              console.log('Photographer Allotted:', formData);
              onClose();
            }}
            className="flex-[2] px-4 py-2 bg-sky-600 text-white font-bold text-xs rounded-lg hover:bg-sky-700 shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <CheckCircle2 size={16} />
            Allot Photographer
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhotographerAllotmentForm;
