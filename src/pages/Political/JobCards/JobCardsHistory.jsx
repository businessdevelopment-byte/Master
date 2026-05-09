import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import { getInfData } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';

const JobCardsHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.JOB_CARDS_HISTORY));
  }, []);

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Voiceover', key: 'voiceover' },
    { header: 'Idea Details/Topic', key: 'ideaDetails' },
    { header: 'Reference Link', key: 'attachmentLink' },
    { header: 'Editor Name', key: 'editorName' },
    { header: 'Voiceover Person', key: 'voiceoverPersonName' },
    { header: 'Coordinator', key: 'projectCoordinatorName' },
    { header: 'PC Email', key: 'pcEmail' },
    { header: 'Priority', key: 'priority' },
    { header: 'Status', key: 'status' },
    { header: 'Attachment Link', key: 'attachmentLink' },
    { header: 'File Upload', key: 'fileUpload' },
    { header: 'Remarks', key: 'remarks' },
    { header: 'Created Date', key: 'createdDate' },
    { header: 'Updated Date', key: 'updatedDate' },
    { header: 'Current Stage', key: 'currentStage' },
    { header: 'Completed By', key: 'completedBy' },
  ];

  return (
    <PMSTable columns={columns} data={data} filters={filters} title="Job Cards History" />
  );
};

export default JobCardsHistory;
