import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import ReEditQCForm from './ReEditQCForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import { ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const ReEditQCPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.RE_EDIT_QC_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    const nextModule = formData.reEditQCStatus === 'Approved' ? STORAGE_KEYS.WATERMARK_PENDING : STORAGE_KEYS.RE_EDIT_PENDING;

    movePMSRow(
      STORAGE_KEYS.RE_EDIT_QC_PENDING,
      STORAGE_KEYS.RE_EDIT_QC_HISTORY,
      selectedRow.id,
      nextModule,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.RE_EDIT_QC_PENDING));
    setIsFormOpen(false);
    toast.success(`Re-Edit QC for ${selectedRow.jobId} updated`);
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
    { header: 'Sent Back for Re-Edit 2', key: 'sentBackReEdit2' },
    { header: 'Re-Edit Trigger Source', key: 'reEditTrigger' },
    { header: 'Editor Assigned for Re-Edit', key: 'editorAssignedReEdit' },
    { header: 'Re-Editor Assigned By', key: 'reEditorAssignedBy' },
    { header: 'Number of Cuts Delivered 2', key: 'numCutsDelivered2' },
    { header: 'Re-Edit Status', key: 'reEditStatus' },
    { header: 'Final Client Approval 2', key: 'finalClientApproval2' },
    { header: 'Ops Remarks 6', key: 'opsRemarks6' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} 
        onAction={handleOpenForm} actionLabel="QC Verify" actionIcon={ShieldCheck}
        filters={filters}
      />
      {isFormOpen && (
        <ReEditQCForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default ReEditQCPending;
