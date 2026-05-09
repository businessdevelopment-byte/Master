import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import SendScriptForm from './SendScriptForm';
import { getInfData, moveInfRow } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';
import { Send } from 'lucide-react';
import toast from 'react-hot-toast';

const SendScriptPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.SEND_SCRIPT_PENDING));
  }, []);

  const handleAction = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    moveInfRow(
      INFLUENCER_STORAGE_KEYS.SEND_SCRIPT_PENDING,
      INFLUENCER_STORAGE_KEYS.SEND_SCRIPT_HISTORY,
      selectedRow.id,
      INFLUENCER_STORAGE_KEYS.SHOOTING_PENDING,
      formData
    );
    setData(getInfData(INFLUENCER_STORAGE_KEYS.SEND_SCRIPT_PENDING));
    setIsFormOpen(false);
    toast.success(`Send status updated for ${selectedRow.jobCardNumber}`);
  };

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'Send Status', key: 'sendStatus' },
    { header: 'Script Link', key: 'scriptAttachmentLink' },
    { header: 'Script File', key: 'scriptFileUpload' },
    { header: 'Shared Platform', key: 'sharedPlatform' },
    { header: 'Shared By', key: 'sharedBy' },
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
        onAction={handleAction} actionLabel="Action" actionIcon={Send}
      />
      {isFormOpen && (
        <SendScriptForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default SendScriptPending;
