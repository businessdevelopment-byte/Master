import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import ShootingForm from './ShootingForm';
import { getInfData, moveInfRow } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';
import { Camera } from 'lucide-react';
import toast from 'react-hot-toast';

const ShootingPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.SHOOTING_PENDING));
  }, []);

  const handleAction = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    moveInfRow(
      INFLUENCER_STORAGE_KEYS.SHOOTING_PENDING,
      INFLUENCER_STORAGE_KEYS.SHOOTING_HISTORY,
      selectedRow.id,
      INFLUENCER_STORAGE_KEYS.VOICEOVER_PENDING,
      formData
    );
    setData(getInfData(INFLUENCER_STORAGE_KEYS.SHOOTING_PENDING));
    setIsFormOpen(false);
    toast.success(`Shooting updated for ${selectedRow.jobCardNumber}`);
  };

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
    { header: 'Created Date', key: 'createdDate' },
    { header: 'Updated Date', key: 'updatedDate' },
    { header: 'Priority', key: 'priority' },
    { header: 'Status', key: 'status' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} filters={filters} 
        onAction={handleAction} actionLabel="Action" actionIcon={Camera}
      />
      {isFormOpen && (
        <ShootingForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default ShootingPending;
