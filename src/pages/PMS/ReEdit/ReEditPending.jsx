import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import ReEditForm from './ReEditForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import { RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const ReEditPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.RE_EDIT_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    movePMSRow(
      STORAGE_KEYS.RE_EDIT_PENDING,
      STORAGE_KEYS.RE_EDIT_HISTORY,
      selectedRow.id,
      STORAGE_KEYS.RE_EDIT_QC_PENDING,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.RE_EDIT_PENDING));
    setIsFormOpen(false);
    toast.success(`Re-Edit for ${selectedRow.jobId} updated`);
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
    { header: 'Sent Back for Re-Edit 1', key: 'sentBackReEdit1' },
    { header: 'Edit QC Status', key: 'editQCStatus' },
    { header: 'Final Number of Edits', key: 'finalNumEdits' },
    { header: 'Final Client Approval 1', key: 'finalClientApproval1' },
    { header: 'Ops Remarks 5', key: 'opsRemarks5' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} 
        onAction={handleOpenForm} actionLabel="Re-Edit" actionIcon={RefreshCw}
        filters={filters}
      />
      {isFormOpen && (
        <ReEditForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default ReEditPending;
