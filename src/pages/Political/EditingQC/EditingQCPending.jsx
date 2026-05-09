import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import EditingQCForm from './EditingQCForm';
import { getInfData, moveInfRow } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';
import { ClipboardCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const EditingQCPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.EDITING_QC_PENDING));
  }, []);

  const handleAction = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    const isApproved = formData.qcStatus === 'Approved';
    const nextStep = isApproved ? INFLUENCER_STORAGE_KEYS.VIDEO_CHECK_PENDING : INFLUENCER_STORAGE_KEYS.RE_EDIT_PENDING;
    
    moveInfRow(
      INFLUENCER_STORAGE_KEYS.EDITING_QC_PENDING,
      INFLUENCER_STORAGE_KEYS.EDITING_QC_HISTORY,
      selectedRow.id,
      nextStep,
      formData
    );
    setData(getInfData(INFLUENCER_STORAGE_KEYS.EDITING_QC_PENDING));
    setIsFormOpen(false);
    toast.success(isApproved ? `QC Approved for ${selectedRow.jobCardNumber}` : `QC Rejected - Moved to Re-Edit`);
  };

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'QC Status', key: 'qcStatus' },
    { header: 'Video Link', key: 'videoLink' },
    { header: 'Video File', key: 'videoFileUpload' },
    { header: 'QC Done By', key: 'qcDoneBy' },
    { header: 'QC Rating', key: 'qcRating' },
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
        onAction={handleAction} actionLabel="Action" actionIcon={ClipboardCheck}
      />
      {isFormOpen && (
        <EditingQCForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default EditingQCPending;
