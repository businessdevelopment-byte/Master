import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import { getInfData } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';

const ShootingHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.SHOOTING_HISTORY));
  }, []);

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'Shooting Status', key: 'shootingStatus' },
    { header: 'Shooting Link', key: 'shootingAttachmentLink' },
    { header: 'Shooting File', key: 'shootingFileUpload' },
    { header: 'Shoot Date', key: 'shootDate' },
    { header: 'Shoot Location', key: 'shootLocation' },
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
    <PMSTable columns={columns} data={data} filters={filters} title="Shooting History" />
  );
};

export default ShootingHistory;
