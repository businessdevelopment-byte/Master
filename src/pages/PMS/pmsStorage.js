import { STORAGE_KEYS, INITIAL_STORAGE } from './pmsConstants';
import { generateDummyData } from './utils/dummyData';

export const getPMSData = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : INITIAL_STORAGE[key] || [];
};

export const savePMSData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const movePMSRow = (sourceKey, targetKey, rowId, nextModuleKey = null, updatedRowData = null) => {
  const sourceData = getPMSData(sourceKey);
  const rowIndex = sourceData.findIndex(row => row.id === rowId || row.jobId === rowId);
  
  if (rowIndex === -1) return;

  const [row] = sourceData.splice(rowIndex, 1);
  const updatedRow = updatedRowData ? { ...row, ...updatedRowData, updatedAt: new Date().toISOString() } : { ...row, updatedAt: new Date().toISOString() };
  
  savePMSData(sourceKey, sourceData);

  const targetData = getPMSData(targetKey);
  targetData.unshift(updatedRow);
  savePMSData(targetKey, targetData);

  if (nextModuleKey) {
    const nextData = getPMSData(nextModuleKey);
    nextData.unshift(updatedRow);
    savePMSData(nextModuleKey, nextData);
  }
};

export const initializePMSStorage = (forceReset = false) => {
  const CURRENT_VERSION = 'v2_1000rows';
  const savedVersion = localStorage.getItem('pms_storage_version');

  if (forceReset || savedVersion !== CURRENT_VERSION) {
    // We don't want to clear EVERYTHING (like login session), just PMS keys
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
    localStorage.setItem('pms_storage_version', CURRENT_VERSION);
  } else {
    // If not forcing and version matches, check if we even need to proceed
    const firstKey = STORAGE_KEYS.SALES_TEAM;
    if (localStorage.getItem(firstKey) && JSON.parse(localStorage.getItem(firstKey)).length > 0) {
      return; // Already initialized
    }
  }

  const dummy = generateDummyData();
  
  const mapping = [
    { pending: STORAGE_KEYS.SALES_TEAM, history: STORAGE_KEYS.SALES_TEAM_HISTORY },
    { pending: STORAGE_KEYS.REPORTING_CHECK_PENDING, history: STORAGE_KEYS.REPORTING_CHECK_HISTORY },
    { pending: STORAGE_KEYS.DURING_SHOOT_PENDING, history: STORAGE_KEYS.DURING_SHOOT_HISTORY },
    { pending: STORAGE_KEYS.AFTER_SHOOT_PENDING, history: STORAGE_KEYS.AFTER_SHOOT_HISTORY },
    { pending: STORAGE_KEYS.DATA_COLLECTION_PENDING, history: STORAGE_KEYS.DATA_COLLECTION_HISTORY },
    { pending: STORAGE_KEYS.DATA_QUALITY_PENDING, history: STORAGE_KEYS.DATA_QUALITY_HISTORY },
    { pending: STORAGE_KEYS.RESHOOT_PENDING, history: STORAGE_KEYS.RESHOOT_HISTORY },
    { pending: STORAGE_KEYS.EDITING_PENDING, history: STORAGE_KEYS.EDITING_HISTORY },
    { pending: STORAGE_KEYS.EDITING_QC_PENDING, history: STORAGE_KEYS.EDITING_QC_HISTORY },
    { pending: STORAGE_KEYS.RE_EDIT_PENDING, history: STORAGE_KEYS.RE_EDIT_HISTORY },
    { pending: STORAGE_KEYS.RE_EDIT_QC_PENDING, history: STORAGE_KEYS.RE_EDIT_QC_HISTORY },
    { pending: STORAGE_KEYS.WATERMARK_PENDING, history: STORAGE_KEYS.WATERMARK_HISTORY },
    { pending: STORAGE_KEYS.PAYMENT_PENDING, history: STORAGE_KEYS.PAYMENT_HISTORY },
    { pending: STORAGE_KEYS.DELIVERY_PENDING, history: STORAGE_KEYS.DELIVERY_HISTORY },
  ];

  mapping.forEach((keys, stepIndex) => {
    // 1000 / 14 steps ~= 71 rows per step.
    const start = stepIndex * 70;
    
    // Populate Pending
    const pendingData = dummy.slice(start, start + 35);
    savePMSData(keys.pending, pendingData);

    // Populate History
    const historyData = dummy.slice(start + 35, start + 70);
    savePMSData(keys.history, historyData);
  });

  // Initialize any remaining keys if they don't exist
  Object.keys(STORAGE_KEYS).forEach(key => {
    const storageKey = STORAGE_KEYS[key];
    if (!localStorage.getItem(storageKey)) {
      savePMSData(storageKey, []);
    }
  });
};
