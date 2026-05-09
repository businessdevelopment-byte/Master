import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import { getInfData } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';

const ScriptWritingHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.SCRIPT_WRITING_HISTORY));
  }, []);

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'Script Status', key: 'scriptWritingStatus' },
    { header: 'Script Link', key: 'scriptAttachmentLink' },
    { header: 'Script File', key: 'scriptFileUpload' },
    { header: 'Script Notes', key: 'scriptNotes' },
    { header: 'Writer Name', key: 'writerName' },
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
    <PMSTable columns={columns} data={data} filters={filters} title="Script Writing History" />
  );
};

export default ScriptWritingHistory;
