import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import VoiceOverForm from './VoiceOverForm';
import { getInfData, moveInfRow } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';
import { Mic } from 'lucide-react';
import toast from 'react-hot-toast';

const VoiceOverPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.VOICEOVER_PENDING));
  }, []);

  const handleAction = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    moveInfRow(
      INFLUENCER_STORAGE_KEYS.VOICEOVER_PENDING,
      INFLUENCER_STORAGE_KEYS.VOICEOVER_HISTORY,
      selectedRow.id,
      INFLUENCER_STORAGE_KEYS.EDITING_PENDING,
      formData
    );
    setData(getInfData(INFLUENCER_STORAGE_KEYS.VOICEOVER_PENDING));
    setIsFormOpen(false);
    toast.success(`VoiceOver updated for ${selectedRow.jobCardNumber}`);
  };

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'Voiceover Status', key: 'voiceoverStatus' },
    { header: 'Voiceover Link', key: 'voiceoverLink' },
    { header: 'Voiceover File', key: 'voiceoverFileUpload' },
    { header: 'Voiceover Artist', key: 'voiceoverArtist' },
    { header: 'Language', key: 'language' },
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
        onAction={handleAction} actionLabel="Action" actionIcon={Mic}
      />
      {isFormOpen && (
        <VoiceOverForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default VoiceOverPending;
