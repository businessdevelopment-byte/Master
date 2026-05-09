import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import DuringShootForm from './DuringShootForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import { MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';

const DuringShootPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.DURING_SHOOT_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    movePMSRow(
      STORAGE_KEYS.DURING_SHOOT_PENDING,
      STORAGE_KEYS.DURING_SHOOT_HISTORY,
      selectedRow.id,
      STORAGE_KEYS.AFTER_SHOOT_PENDING,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.DURING_SHOOT_PENDING));
    setIsFormOpen(false);
    toast.success(`Feedback for ${selectedRow.jobId} recorded`);
  };

  const columns = [
    { header: 'Job Id', key: 'jobId' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Client', key: 'client' },
    { header: 'Job Genre', key: 'jobGenre' },
    { header: 'Custom Id Name', key: 'customIdName' },
    { header: 'Custom Id', key: 'customId' },
    { header: 'Select Sales Executive', key: 'salesExecutive' },
    { header: 'Job Date', key: 'jobDate' },
    { header: 'Delivery Date (On/Before)', key: 'deliveryDate' },
    { header: 'Job Time', key: 'jobTime' },
    { header: 'POC Name', key: 'pocName' },
    { header: 'POC Contact', key: 'pocContact' },
    { header: 'Photographer Reached', key: 'photographerReached' },
    { header: 'Client Reached', key: 'clientReached' },
    { header: 'Photographer / Client Delay Remarks', key: 'delayRemarks' },
    { header: 'Initial Client Feedback Summary', key: 'initialFeedback' },
    { header: 'Photographer Feedback 1', key: 'photographerFeedback1' },
    { header: 'Ops Remarks-1', key: 'opsRemarks1' },
    { header: 'Status-1', key: 'status1' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} 
        onAction={handleOpenForm} actionLabel="Record Feedback" actionIcon={MessageSquare}
        filters={filters}
      />
      {isFormOpen && (
        <DuringShootForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default DuringShootPending;
