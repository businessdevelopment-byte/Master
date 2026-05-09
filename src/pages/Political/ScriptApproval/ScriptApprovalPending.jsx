import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import ScriptApprovalForm from './ScriptApprovalForm';
import { getInfData, moveInfRow } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';
import { CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const ScriptApprovalPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.SCRIPT_APPROVAL_PENDING));
  }, []);

  const handleAction = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    moveInfRow(
      INFLUENCER_STORAGE_KEYS.SCRIPT_APPROVAL_PENDING,
      INFLUENCER_STORAGE_KEYS.SCRIPT_APPROVAL_HISTORY,
      selectedRow.id,
      INFLUENCER_STORAGE_KEYS.SEND_SCRIPT_PENDING,
      formData
    );
    setData(getInfData(INFLUENCER_STORAGE_KEYS.SCRIPT_APPROVAL_PENDING));
    setIsFormOpen(false);
    toast.success(`Approval status updated for ${selectedRow.jobCardNumber}`);
  };

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'Approval Status', key: 'approvalStatus' },
    { header: 'Script Link', key: 'scriptAttachmentLink' },
    { header: 'Script File', key: 'scriptFileUpload' },
    { header: 'Approved By', key: 'approvedBy' },
    { header: 'Editor Name', key: 'editorName' },
    { header: 'Voiceover Person', key: 'voiceoverPersonName' },
    { header: 'Coordinator', key: 'projectCoordinatorName' },
    { header: 'PC Email', key: 'pcEmail' },
    { header: 'Remarks', key: 'remarks' },
    { header: 'Created Date', key: 'createdDate' },
    { header: 'Updated Date', key: 'updatedDate' },
    { header: 'Current Stage', key: 'currentStage' },
    { header: 'Priority', key: 'priority' },
    { header: 'Status', key: 'status' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} filters={filters} 
        onAction={handleAction} actionLabel="Action" actionIcon={CheckCircle}
      />
      {isFormOpen && (
        <ScriptApprovalForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default ScriptApprovalPending;
