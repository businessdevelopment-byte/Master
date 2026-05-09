import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import { getInfData } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';

const SendScriptHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.SEND_SCRIPT_HISTORY));
  }, []);

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'Send Status', key: 'sendStatus' },
    { header: 'Shared Platform', key: 'sharedPlatform' },
    { header: 'Shared By', key: 'sharedBy' },
    { header: 'Script Link', key: 'scriptAttachmentLink' },
    { header: 'Script File', key: 'scriptFileUpload' },
    { header: 'Editor Name', key: 'editorName' },
    { header: 'Voiceover Person', key: 'voiceoverPersonName' },
    { header: 'Coordinator', key: 'projectCoordinatorName' },
    { header: 'PC Email', key: 'pcEmail' },
    { header: 'Remarks', key: 'remarks' },
    { header: 'Priority', key: 'priority' },
    { header: 'Status', key: 'status' },
    { header: 'Created Date', key: 'createdDate' },
    { header: 'Updated Date', key: 'updatedDate' },
    { header: 'Completed By', key: 'completedBy' },
  ];

  return (
    <PMSTable columns={columns} data={data} filters={filters} title="Send Script History" />
  );
};

export default SendScriptHistory;
