import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import { getInfData } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';

const EditingHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.EDITING_HISTORY));
  }, []);

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'Editing Status', key: 'editingStatus' },
    { header: 'Video Link', key: 'videoLink' },
    { header: 'Video File', key: 'videoFileUpload' },
    { header: 'Assigned Editor', key: 'assignedEditor' },
    { header: 'Software', key: 'editingSoftware' },
    { header: 'Editor Name', key: 'editorName' },
    { header: 'Coordinator', key: 'projectCoordinatorName' },
    { header: 'PC Email', key: 'pcEmail' },
    { header: 'Remarks', key: 'remarks' },
    { header: 'Priority', key: 'priority' },
    { header: 'Status', key: 'status' },
    { header: 'Created Date', key: 'createdDate' },
    { header: 'Updated Date', key: 'updatedDate' },
    { header: 'Completed By', key: 'completedBy' },
    { header: 'Current Stage', key: 'currentStage' },
  ];

  return (
    <PMSTable columns={columns} data={data} filters={filters} title="Editing History" />
  );
};

export default EditingHistory;
