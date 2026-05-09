import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import ReEditForm from './ReEditForm';
import { getInfData, moveInfRow } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';
import { RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const ReEditPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.RE_EDIT_PENDING));
  }, []);

  const handleAction = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    moveInfRow(
      INFLUENCER_STORAGE_KEYS.RE_EDIT_PENDING,
      INFLUENCER_STORAGE_KEYS.RE_EDIT_HISTORY,
      selectedRow.id,
      INFLUENCER_STORAGE_KEYS.RE_QC_PENDING,
      formData
    );
    setData(getInfData(INFLUENCER_STORAGE_KEYS.RE_EDIT_PENDING));
    setIsFormOpen(false);
    toast.success(`Re-Edit updated for ${selectedRow.jobCardNumber}`);
  };

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'Re-edit Status', key: 'reEditStatus' },
    { header: 'Video Link', key: 'videoLink' },
    { header: 'Video File', key: 'videoFileUpload' },
    { header: 'Assigned Editor', key: 'assignedEditor' },
    { header: 'Re-edit Reason', key: 'reEditReason' },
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
        onAction={handleAction} actionLabel="Action" actionIcon={RefreshCw}
      />
      {isFormOpen && (
        <ReEditForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default ReEditPending;
