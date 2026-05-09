import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import DataCollectionForm from './DataCollectionForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import { FolderDown } from 'lucide-react';
import toast from 'react-hot-toast';

const DataCollectionPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.DATA_COLLECTION_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    movePMSRow(
      STORAGE_KEYS.DATA_COLLECTION_PENDING,
      STORAGE_KEYS.DATA_COLLECTION_HISTORY,
      selectedRow.id,
      STORAGE_KEYS.DATA_QUALITY_PENDING,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.DATA_COLLECTION_PENDING));
    setIsFormOpen(false);
    toast.success(`Data collection for ${selectedRow.jobId} completed`);
  };

  const columns = [
    { header: 'Job Id', key: 'jobId' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Client', key: 'client' },
    { header: 'Job Genre', key: 'jobGenre' },
    { header: 'Custom Id', key: 'customId' },
    { header: 'Select Sales Executive', key: 'salesExecutive' },
    { header: 'Delivery Date (On/Before)', key: 'deliveryDate' },
    { header: 'POC Name', key: 'pocName' },
    { header: 'POC Contact', key: 'pocContact' },
    { header: 'Total Shoot Days', key: 'totalShootDays' },
    { header: 'Shoot Completed', key: 'shootCompleted' },
    { header: 'Photographer Sign-off Received', key: 'photographerSignOff' },
    { header: 'Client Confirmation Received', key: 'clientConfirmation' },
    { header: 'Equipment / Coverage Issues', key: 'equipmentIssues' },
    { header: 'Pending Coverage', key: 'pendingCoverage' },
    { header: 'Feedback Video of Client', key: 'feedbackVideo' },
    { header: 'Reason for not taking Client Review', key: 'noReviewReason' },
    { header: 'After-Shoot Status', key: 'afterShootStatus' },
    { header: 'Ops Remarks-3', key: 'opsRemarks3' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} 
        onAction={handleOpenForm} actionLabel="Collect Data" actionIcon={FolderDown}
        filters={filters}
      />
      {isFormOpen && (
        <DataCollectionForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default DataCollectionPending;
