export const INFLUENCER_VERSION = 'inf_v1_20_columns';

export const INFLUENCER_STORAGE_KEYS = {
  JOB_CARDS_PENDING: 'inf_jobCardsPending',
  JOB_CARDS_HISTORY: 'inf_jobCardsHistory',
  INFLUENCER_DETAILS_PENDING: 'inf_detailsPending',
  INFLUENCER_DETAILS_HISTORY: 'inf_detailsHistory',
  SCRIPT_WRITING_PENDING: 'inf_scriptWritingPending',
  SCRIPT_WRITING_HISTORY: 'inf_scriptWritingHistory',
  SCRIPT_APPROVAL_PENDING: 'inf_scriptApprovalPending',
  SCRIPT_APPROVAL_HISTORY: 'inf_scriptApprovalHistory',
  SEND_SCRIPT_PENDING: 'inf_sendScriptPending',
  SEND_SCRIPT_HISTORY: 'inf_sendScriptHistory',
  SHOOTING_PENDING: 'inf_shootingPending',
  SHOOTING_HISTORY: 'inf_shootingHistory',
  VOICEOVER_PENDING: 'inf_voiceoverPending',
  VOICEOVER_HISTORY: 'inf_voiceoverHistory',
  EDITING_PENDING: 'inf_editingPending',
  EDITING_HISTORY: 'inf_editingHistory',
  EDITING_QC_PENDING: 'inf_editingQCPending',
  EDITING_QC_HISTORY: 'inf_editingQCHistory',
  RE_EDIT_PENDING: 'inf_reEditPending',
  RE_EDIT_HISTORY: 'inf_reEditHistory',
  RE_QC_PENDING: 'inf_reQCPending',
  RE_QC_HISTORY: 'inf_reQCHistory',
  VIDEO_CHECK_PENDING: 'inf_videoCheckPending',
  VIDEO_CHECK_HISTORY: 'inf_videoCheckHistory',
  DELIVERY_POSTING_PENDING: 'inf_deliveryPostingPending',
  DELIVERY_POSTING_HISTORY: 'inf_deliveryPostingHistory',
  DOCUMENT_POST_PENDING: 'inf_documentPostPending',
  DOCUMENT_POST_HISTORY: 'inf_documentPostHistory'
};

export const INITIAL_INFLUENCER_STORAGE = Object.values(INFLUENCER_STORAGE_KEYS).reduce((acc, key) => {
  acc[key] = [];
  return acc;
}, {});
