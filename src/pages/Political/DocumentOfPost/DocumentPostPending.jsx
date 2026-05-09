import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import DocumentPostForm from './DocumentPostForm';
import { getInfData, moveInfRow } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';
import { FileText } from 'lucide-react';
import toast from 'react-hot-toast';

const DocumentPostPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.DOCUMENT_POST_PENDING));
  }, []);

  const handleAction = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    moveInfRow(
      INFLUENCER_STORAGE_KEYS.DOCUMENT_POST_PENDING,
      INFLUENCER_STORAGE_KEYS.DOCUMENT_POST_HISTORY,
      selectedRow.id,
      null,
      formData
    );
    setData(getInfData(INFLUENCER_STORAGE_KEYS.DOCUMENT_POST_PENDING));
    setIsFormOpen(false);
    toast.success(`Post documentation completed for ${selectedRow.jobCardNumber}`);
  };

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'Post Status', key: 'postStatus' },
    { header: 'Link of Post', key: 'linkOfPost' },
    { header: 'Views', key: 'currentViews' },
    { header: 'Likes', key: 'likes' },
    { header: 'Comments', key: 'comments' },
    { header: 'Shares', key: 'shares' },
    { header: 'DB', key: 'db' },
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
        onAction={handleAction} actionLabel="Action" actionIcon={FileText}
      />
      {isFormOpen && (
        <DocumentPostForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default DocumentPostPending;
