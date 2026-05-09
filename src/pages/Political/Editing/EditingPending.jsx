import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import EditingForm from './EditingForm';
import { getInfData, moveInfRow } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';
import { Film } from 'lucide-react';
import toast from 'react-hot-toast';

const EditingPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.EDITING_PENDING));
  }, []);

  const handleAction = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    moveInfRow(
      INFLUENCER_STORAGE_KEYS.EDITING_PENDING,
      INFLUENCER_STORAGE_KEYS.EDITING_HISTORY,
      selectedRow.id,
      INFLUENCER_STORAGE_KEYS.EDITING_QC_PENDING,
      formData
    );
    setData(getInfData(INFLUENCER_STORAGE_KEYS.EDITING_PENDING));
    setIsFormOpen(false);
    toast.success(`Editing updated for ${selectedRow.jobCardNumber}`);
  };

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
        onAction={handleAction} actionLabel="Action" actionIcon={Film}
      />
      {isFormOpen && (
        <EditingForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default EditingPending;
