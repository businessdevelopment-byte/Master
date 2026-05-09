import React, { useState, useEffect } from 'react';
import PMSModal from '../../PMS/common/PMSModal';
import { Activity, Eye, Heart, MessageSquare, Share2, Database, Link2, AlertCircle, CheckCircle2 } from 'lucide-react';

const DocumentPostForm = ({ isOpen, onClose, rowData, onSave }) => {
  const [formData, setFormData] = useState({
    postStatus: '',
    linkOfPost: '',
    currentViews: '',
    likes: '',
    comments: '',
    shares: '',
    db: '',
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
      isOpen={isOpen} onClose={onClose} title="Performance Tracking" rowData={rowData} onSave={handleSave}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider text-sky-600">
              <Activity size={12} className="text-sky-500" /> Post Status
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['Pending', 'Live'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, postStatus: opt })}
                  className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${
                    formData.postStatus === opt
                      ? opt === 'Live' ? 'bg-white text-emerald-600 shadow-sm' : 'bg-white text-sky-700 shadow-sm'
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
              <Link2 size={12} className="text-sky-500" /> Post Link
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.linkOfPost}
              onChange={(e) => setFormData({ ...formData, linkOfPost: e.target.value })}
              placeholder="https://..."
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Eye size={12} className="text-sky-500" /> Views
            </label>
            <input 
              type="number"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-bold text-sky-700"
              value={formData.currentViews}
              onChange={(e) => setFormData({ ...formData, currentViews: e.target.value })}
              placeholder="0"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Heart size={12} className="text-sky-500" /> Likes
            </label>
            <input 
              type="number"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-bold text-sky-700"
              value={formData.likes}
              onChange={(e) => setFormData({ ...formData, likes: e.target.value })}
              placeholder="0"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <MessageSquare size={12} className="text-sky-500" /> Comments
            </label>
            <input 
              type="number"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-bold text-sky-700"
              value={formData.comments}
              onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
              placeholder="0"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Share2 size={12} className="text-sky-500" /> Shares
            </label>
            <input 
              type="number"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-bold text-sky-700"
              value={formData.shares}
              onChange={(e) => setFormData({ ...formData, shares: e.target.value })}
              placeholder="0"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <Database size={12} className="text-sky-500" /> DB Reference
            </label>
            <input 
              type="text"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all shadow-sm font-medium"
              value={formData.db}
              onChange={(e) => setFormData({ ...formData, db: e.target.value })}
              placeholder="Entry ID"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider">
              <AlertCircle size={12} className="text-sky-500" /> Priority
            </label>
            <div className="flex bg-slate-100 p-0.5 rounded-lg">
              {['High', 'Med', 'Low'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, priority: opt === 'Med' ? 'Medium' : opt })}
                  className={`flex-1 py-1 text-[9px] font-bold rounded-md transition-all ${
                    (formData.priority === opt || (formData.priority === 'Medium' && opt === 'Med'))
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

        <div className="space-y-2">
          <label className="text-[10px] text-slate-600 font-bold mb-1 block flex items-center gap-1.5 uppercase tracking-wider text-sky-600">
            <CheckCircle2 size={12} className="text-sky-500" /> Workflow Status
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
    </PMSModal>
  );
};

export default DocumentPostForm;
