import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import AfterShootForm from './AfterShootForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import { CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const AfterShootPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.AFTER_SHOOT_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    movePMSRow(
      STORAGE_KEYS.AFTER_SHOOT_PENDING,
      STORAGE_KEYS.AFTER_SHOOT_HISTORY,
      selectedRow.id,
      STORAGE_KEYS.DATA_COLLECTION_PENDING,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.AFTER_SHOOT_PENDING));
    setIsFormOpen(false);
    toast.success(`Shoot confirmation for ${selectedRow.jobId} completed`);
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
    { header: 'Shoot Day Number', key: 'shootDayNumber' },
    { header: 'Photographer Feedback 2', key: 'photographerFeedback2' },
    { header: 'Client Feedback', key: 'clientFeedback' },
    { header: 'Photographer Grooming', key: 'photographerGrooming' },
    { header: 'Photo Attachment', key: 'photoAttachment' },
    { header: 'Issues Identified', key: 'issuesIdentified' },
    { header: 'Corrective Action Taken', key: 'correctiveAction' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} 
        onAction={handleOpenForm} actionLabel="Confirm Shoot" actionIcon={CheckCircle2}
        filters={filters}
      />
      {isFormOpen && (
        <AfterShootForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default AfterShootPending;
