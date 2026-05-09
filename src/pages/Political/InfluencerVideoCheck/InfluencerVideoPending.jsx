import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import InfluencerVideoForm from './InfluencerVideoForm';
import { getInfData, moveInfRow } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';
import { CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const InfluencerVideoPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.VIDEO_CHECK_PENDING));
  }, []);

  const handleAction = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    moveInfRow(
      INFLUENCER_STORAGE_KEYS.VIDEO_CHECK_PENDING,
      INFLUENCER_STORAGE_KEYS.VIDEO_CHECK_HISTORY,
      selectedRow.id,
      INFLUENCER_STORAGE_KEYS.DELIVERY_POSTING_PENDING,
      formData
    );
    setData(getInfData(INFLUENCER_STORAGE_KEYS.VIDEO_CHECK_PENDING));
    setIsFormOpen(false);
    toast.success(`Video check completed for ${selectedRow.jobCardNumber}`);
  };

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'Video Status', key: 'videoReceiveStatus' },
    { header: 'Video Link', key: 'videoLink' },
    { header: 'Video File', key: 'videoFileUpload' },
    { header: 'Checked By', key: 'checkedBy' },
    { header: 'Check Status', key: 'checkStatus' },
    { header: 'Editor Name', key: 'editorName' },
    { header: 'Coordinator', key: 'projectCoordinatorName' },
    { header: 'PC Email', key: 'pcEmail' },
    { header: 'Remarks', key: 'remarks' },
    { header: 'Created Date', key: 'createdDate' },
    { header: 'Updated Date', key: 'updatedDate' },
    { header: 'Priority', key: 'priority' },
    { header: 'Status', key: 'status' },
    { header: 'Current Stage', key: 'currentStage' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} filters={filters} 
        onAction={handleAction} actionLabel="Action" actionIcon={CheckCircle2}
      />
      {isFormOpen && (
        <InfluencerVideoForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default InfluencerVideoPending;
