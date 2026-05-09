import { INFLUENCER_STORAGE_KEYS, INITIAL_INFLUENCER_STORAGE, INFLUENCER_VERSION } from '../influencerConstants';
import { generateInfluencerDummyData } from './dummyData';

export const getInfData = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : INITIAL_INFLUENCER_STORAGE[key] || [];
};

export const saveInfData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const moveInfRow = (sourceKey, targetKey, rowId, nextModuleKey = null, updatedRowData = null) => {
  const sourceData = getInfData(sourceKey);
  const rowIndex = sourceData.findIndex(row => row.id === rowId || row.jobCardNumber === rowId);
  
  if (rowIndex === -1) return;

  const [row] = sourceData.splice(rowIndex, 1);
  const updatedRow = updatedRowData ? { ...row, ...updatedRowData, updatedAt: new Date().toISOString() } : { ...row, updatedAt: new Date().toISOString() };
  
  saveInfData(sourceKey, sourceData);

  const targetData = getInfData(targetKey);
  targetData.unshift(updatedRow);
  saveInfData(targetKey, targetData);

  if (nextModuleKey) {
    const nextData = getInfData(nextModuleKey);
    nextData.unshift(updatedRow);
    saveInfData(nextModuleKey, nextData);
  }
};

export const initializeInfluencerStorage = (forceReset = false) => {
  const VERSION = INFLUENCER_VERSION;
  const savedVersion = localStorage.getItem('inf_storage_version');

  if (forceReset || savedVersion !== VERSION) {
    Object.values(INFLUENCER_STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
    localStorage.setItem('inf_storage_version', VERSION);
  } else {
    if (localStorage.getItem(INFLUENCER_STORAGE_KEYS.JOB_CARDS_PENDING) && 
        JSON.parse(localStorage.getItem(INFLUENCER_STORAGE_KEYS.JOB_CARDS_PENDING)).length > 0) {
      return;
    }
  }

  const dummy = generateInfluencerDummyData();
  
  const mapping = [
    { pending: INFLUENCER_STORAGE_KEYS.JOB_CARDS_PENDING, history: INFLUENCER_STORAGE_KEYS.JOB_CARDS_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.INFLUENCER_DETAILS_PENDING, history: INFLUENCER_STORAGE_KEYS.INFLUENCER_DETAILS_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.SCRIPT_WRITING_PENDING, history: INFLUENCER_STORAGE_KEYS.SCRIPT_WRITING_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.SCRIPT_APPROVAL_PENDING, history: INFLUENCER_STORAGE_KEYS.SCRIPT_APPROVAL_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.SEND_SCRIPT_PENDING, history: INFLUENCER_STORAGE_KEYS.SEND_SCRIPT_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.SHOOTING_PENDING, history: INFLUENCER_STORAGE_KEYS.SHOOTING_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.VOICEOVER_PENDING, history: INFLUENCER_STORAGE_KEYS.VOICEOVER_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.EDITING_PENDING, history: INFLUENCER_STORAGE_KEYS.EDITING_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.EDITING_QC_PENDING, history: INFLUENCER_STORAGE_KEYS.EDITING_QC_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.RE_EDIT_PENDING, history: INFLUENCER_STORAGE_KEYS.RE_EDIT_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.RE_QC_PENDING, history: INFLUENCER_STORAGE_KEYS.RE_QC_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.VIDEO_CHECK_PENDING, history: INFLUENCER_STORAGE_KEYS.VIDEO_CHECK_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.DELIVERY_POSTING_PENDING, history: INFLUENCER_STORAGE_KEYS.DELIVERY_POSTING_HISTORY },
    { pending: INFLUENCER_STORAGE_KEYS.DOCUMENT_POST_PENDING, history: INFLUENCER_STORAGE_KEYS.DOCUMENT_POST_HISTORY },
  ];

  mapping.forEach((keys, stepIndex) => {
    const start = stepIndex * 70;
    saveInfData(keys.pending, dummy.slice(start, start + 35));
    saveInfData(keys.history, dummy.slice(start + 35, start + 70));
  });
};
