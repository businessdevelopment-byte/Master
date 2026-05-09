import React, { useState, useEffect } from 'react';
import { Hash, Folder, Tag, Mic, Lightbulb, Link2, User, Mail, AlertCircle, MessageSquare } from 'lucide-react';
import PMSModal from '../../PMS/common/PMSModal';

const JobCardsForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    jobCardNumber: '',
    projectId: '',
    projectName: '',
    type: '',
    voiceover: '',
    ideaDetails: '',
    attachmentLink: '',
    editorName: '',
    voiceoverPersonName: '',
    remarks: '',
    projectCoordinatorName: '',
    pcEmail: '',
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
      isOpen={isOpen} onClose={onClose} title="Job Card Action" rowData={rowData} onSave={handleSave}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Hash size={12} className="text-sky-500" /> Job Card #
            </label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none font-bold text-slate-500" value={formData.jobCardNumber} readOnly />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Folder size={12} className="text-sky-500" /> Project ID
            </label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none font-bold text-slate-500" value={formData.projectId} readOnly />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <Folder size={12} className="text-sky-500" /> Project Name
          </label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.projectName} onChange={(e) => setFormData({...formData, projectName: e.target.value})} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Tag size={12} className="text-sky-500" /> Type
            </label>
            <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Mic size={12} className="text-sky-500" /> Voiceover
            </label>
            <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.voiceover} onChange={(e) => setFormData({...formData, voiceover: e.target.value})} />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <Lightbulb size={12} className="text-sky-500" /> Idea Details / Topic
          </label>
          <textarea className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all resize-none h-16 font-medium" value={formData.ideaDetails} onChange={(e) => setFormData({...formData, ideaDetails: e.target.value})} />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
            <Link2 size={12} className="text-sky-500" /> Reference Link
          </label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.attachmentLink} onChange={(e) => setFormData({...formData, attachmentLink: e.target.value})} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <User size={12} className="text-sky-500" /> Editor Name
            </label>
            <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.editorName} onChange={(e) => setFormData({...formData, editorName: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <User size={12} className="text-sky-500" /> Voice Talent
            </label>
            <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.voiceoverPersonName} onChange={(e) => setFormData({...formData, voiceoverPersonName: e.target.value})} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <User size={12} className="text-sky-500" /> Coordinator
            </label>
            <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.projectCoordinatorName} onChange={(e) => setFormData({...formData, projectCoordinatorName: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Mail size={12} className="text-sky-500" /> PC Email
            </label>
            <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.pcEmail} onChange={(e) => setFormData({...formData, pcEmail: e.target.value})} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <AlertCircle size={12} className="text-sky-500" /> Priority
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg overflow-x-auto">
              {['High', 'Medium', 'Low', 'Urgent'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, priority: opt })}
                  className={`flex-1 py-1 px-2 text-[9px] font-bold rounded-md transition-all whitespace-nowrap ${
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
              <AlertCircle size={12} className="text-sky-500" /> Status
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
            <MessageSquare size={12} className="text-sky-500" /> Remarks
          </label>
          <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium" value={formData.remarks} onChange={(e) => setFormData({...formData, remarks: e.target.value})} placeholder="Additional notes..." />
        </div>
      </div>
    </PMSModal>
  );
};

export default JobCardsForm;
