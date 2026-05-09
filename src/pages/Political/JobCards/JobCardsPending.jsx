import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import JobCardsForm from './JobCardsForm';
import { getInfData, moveInfRow } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';
import { Settings } from 'lucide-react';
import toast from 'react-hot-toast';

const JobCardsPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.JOB_CARDS_PENDING));
  }, []);

  const handleAction = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    moveInfRow(
      INFLUENCER_STORAGE_KEYS.JOB_CARDS_PENDING,
      INFLUENCER_STORAGE_KEYS.JOB_CARDS_HISTORY,
      selectedRow.id,
      INFLUENCER_STORAGE_KEYS.INFLUENCER_DETAILS_PENDING,
      formData
    );
    setData(getInfData(INFLUENCER_STORAGE_KEYS.JOB_CARDS_PENDING));
    setIsFormOpen(false);
    toast.success(`Job Card ${selectedRow.jobCardNumber} processed`);
  };

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Voiceover', key: 'voiceover' },
    { header: 'Idea Details/Topic', key: 'ideaDetails' },
    { header: 'Reference Link', key: 'attachmentLink' },
    { header: 'Editor Name', key: 'editorName' },
    { header: 'Voiceover Person', key: 'voiceoverPersonName' },
    { header: 'Coordinator', key: 'projectCoordinatorName' },
    { header: 'PC Email', key: 'pcEmail' },
    { header: 'Created Date', key: 'createdDate' },
    { header: 'Updated Date', key: 'updatedDate' },
    { header: 'Current Stage', key: 'currentStage' },
    { header: 'Priority', key: 'priority' },
    { header: 'Status', key: 'status' },
    { header: 'Attachment Link', key: 'attachmentLink' },
    { header: 'File Upload', key: 'fileUpload' },
    { header: 'Remarks', key: 'remarks' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} filters={filters} 
        onAction={handleAction} actionLabel="Action" actionIcon={Settings}
      />
      {isFormOpen && (
        <JobCardsForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default JobCardsPending;
