import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import EditingForm from './EditingForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import { Scissors } from 'lucide-react';
import toast from 'react-hot-toast';

const EditingPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.EDITING_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    movePMSRow(
      STORAGE_KEYS.EDITING_PENDING,
      STORAGE_KEYS.EDITING_HISTORY,
      selectedRow.id,
      STORAGE_KEYS.EDITING_QC_PENDING,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.EDITING_PENDING));
    setIsFormOpen(false);
    toast.success(`Editing for ${selectedRow.jobId} updated`);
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
    { header: 'Reshoot Reason', key: 'reshootReason' },
    { header: 'New Job Created', key: 'newJobCreated' },
    { header: 'New Job Id', key: 'newJobId' },
    { header: 'Ops Remarks', key: 'opsRemarks4' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} 
        onAction={handleOpenForm} actionLabel="Start Editing" actionIcon={Scissors}
        filters={filters}
      />
      {isFormOpen && (
        <EditingForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default EditingPending;
