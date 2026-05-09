import React, { useState } from 'react';
import { X, Save, BookOpen, Video, MapPin, Shirt, Link, MessageSquare, Mic, Users, CheckCircle } from 'lucide-react';

const StoryBriefingForm = ({ isOpen, onClose, rowData }) => {
  const [formData, setFormData] = useState({
    briefingMode1: 'Zoom Call',
    storyTheme: '',
    shootStyle: '',
    keyMoments: '',
    referenceLink1: '',
    locations3: '',
    outfitsBride3: '',
    outfitsGroom3: '',
    videoEditingStyle: '',
    additionalRequirement: '',
    specialInstructions1: '',
    voiceUpload: null,
    shotListReceived: 'No',
    briefShared: 'No',
    finalBriefStatus: 'Pending'
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] md:max-h-[85vh] flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Fixed Header */}
        <div className="bg-sky-600 px-5 py-3.5 flex justify-between items-center flex-shrink-0">
          <div>
            <h3 className="text-white font-bold text-base leading-none">Story Briefing & Creative Vision</h3>
            <p className="text-sky-100 text-[10px] mt-1 opacity-90">Job ID: {rowData?.jobId} | Client: {rowData?.client}</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-full">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto flex-1 custom-scrollbar space-y-5">
          {/* Main Creative Vision */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Mic size={12} className="text-sky-500" /> Briefing Mode 1
              </label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.briefingMode1} onChange={e => setFormData({...formData, briefingMode1: e.target.value})}>
                <option>Zoom Call</option>
                <option>Physical Meeting</option>
                <option>Phone Call</option>
                <option>WhatsApp/E-mail</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen size={12} className="text-sky-500" /> Story Theme / Vision
              </label>
              <input type="text" placeholder="e.g. Royal Vintage" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.storyTheme} onChange={e => setFormData({...formData, storyTheme: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Video size={12} className="text-sky-500" /> Shoot Style
              </label>
              <input type="text" placeholder="Candid, Moody, Bright..." className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.shootStyle} onChange={e => setFormData({...formData, shootStyle: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Link size={12} className="text-sky-500" /> Reference Link 1
              </label>
              <input type="text" placeholder="Pinterest/Drive URL" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20" value={formData.referenceLink1} onChange={e => setFormData({...formData, referenceLink1: e.target.value})} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle size={12} className="text-sky-500" /> Key Moments / Priority Events
            </label>
            <textarea rows="2" placeholder="Entry, Varmala, Specific family members..." className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-sky-500/20 resize-none" value={formData.keyMoments} onChange={e => setFormData({...formData, keyMoments: e.target.value})}></textarea>
          </div>

          {/* Logistics / Styles */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <MapPin size={12} className="text-sky-500" /> Preferrable 3 locations
              </label>
              <input type="text" placeholder="Location 1, 2, 3" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none shadow-sm" value={formData.locations3} onChange={e => setFormData({...formData, locations3: e.target.value})} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Shirt size={12} className="text-sky-500" /> 3 Outfits for Bride
                </label>
                <input type="text" placeholder="Lehenga, Saree, Gown..." className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none shadow-sm" value={formData.outfitsBride3} onChange={e => setFormData({...formData, outfitsBride3: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Shirt size={12} className="text-sky-500" /> 3 Outfits for Groom
                </label>
                <input type="text" placeholder="Sherwani, Suit, Tux..." className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none shadow-sm" value={formData.outfitsGroom3} onChange={e => setFormData({...formData, outfitsGroom3: e.target.value})} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Video size={12} className="text-sky-500" /> Video editing style
              </label>
              <input type="text" placeholder="Lyrical, Cinematic, Fast-cut..." className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.videoEditingStyle} onChange={e => setFormData({...formData, videoEditingStyle: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Mic size={12} className="text-sky-500" /> Voice Upload (Briefing)
              </label>
              <input type="file" className="w-full text-xs" onChange={e => setFormData({...formData, voiceUpload: e.target.files[0]})} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare size={12} className="text-sky-500" /> Special Client Instructions 1
              </label>
              <textarea rows="1" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none resize-none" value={formData.specialInstructions1} onChange={e => setFormData({...formData, specialInstructions1: e.target.value})}></textarea>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare size={12} className="text-sky-500" /> Additional requirement
              </label>
              <textarea rows="1" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none resize-none" value={formData.additionalRequirement} onChange={e => setFormData({...formData, additionalRequirement: e.target.value})}></textarea>
            </div>
          </div>

          {/* Workflow Status */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase">Shot List Received</label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.shotListReceived} onChange={e => setFormData({...formData, shotListReceived: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
                <option>Awaited</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase">Shared with Creative</label>
              <select className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none" value={formData.briefShared} onChange={e => setFormData({...formData, briefShared: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-slate-600 font-bold uppercase">Final Brief Status</label>
              <select className="w-full bg-sky-50 border border-sky-200 text-sky-700 rounded-lg px-3 py-2 text-xs outline-none font-bold" value={formData.finalBriefStatus} onChange={e => setFormData({...formData, finalBriefStatus: e.target.value})}>
                <option>Pending</option>
                <option>Approved</option>
                <option>Changes Requested</option>
              </select>
            </div>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex gap-3 flex-shrink-0">
          <button onClick={onClose} className="flex-1 px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:bg-white transition-all active:scale-95">Cancel</button>
          <button onClick={() => { console.log('Saved Story Brief:', formData); onClose(); }} className="flex-[2] px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-100 hover:bg-sky-700 transition-all active:scale-95 flex items-center justify-center gap-2">
            <Save size={16} />
            Finalize Brief
          </button>
        </div>
      </div>
    </div>
  );
};

export default StoryBriefingForm;
