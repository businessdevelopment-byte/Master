import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import DeliveryPostingForm from './DeliveryPostingForm';
import { getInfData, moveInfRow } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';
import { Share2 } from 'lucide-react';
import toast from 'react-hot-toast';

const DeliveryPostingPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.DELIVERY_POSTING_PENDING));
  }, []);

  const handleAction = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    moveInfRow(
      INFLUENCER_STORAGE_KEYS.DELIVERY_POSTING_PENDING,
      INFLUENCER_STORAGE_KEYS.DELIVERY_POSTING_HISTORY,
      selectedRow.id,
      INFLUENCER_STORAGE_KEYS.DOCUMENT_POST_PENDING,
      formData
    );
    setData(getInfData(INFLUENCER_STORAGE_KEYS.DELIVERY_POSTING_PENDING));
    setIsFormOpen(false);
    toast.success(`Delivery status updated for ${selectedRow.jobCardNumber}`);
  };

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'Delivery Status', key: 'deliveryStatus' },
    { header: 'Post Link', key: 'linkOfPost' },
    { header: 'Shared in Client Group', key: 'sharedInClientGroup' },
    { header: 'Posted Platform', key: 'postedPlatform' },
    { header: 'Posted By', key: 'postedBy' },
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
        onAction={handleAction} actionLabel="Action" actionIcon={Share2}
      />
      {isFormOpen && (
        <DeliveryPostingForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default DeliveryPostingPending;
