import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import EditingQCForm from './EditingQCForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import { ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const EditingQCPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.EDITING_QC_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    const nextModule = formData.qcApproval === 'Approved' ? STORAGE_KEYS.WATERMARK_PENDING : STORAGE_KEYS.RE_EDIT_PENDING;
    
    movePMSRow(
      STORAGE_KEYS.EDITING_QC_PENDING,
      STORAGE_KEYS.EDITING_QC_HISTORY,
      selectedRow.id,
      nextModule,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.EDITING_QC_PENDING));
    setIsFormOpen(false);
    toast.success(`QC for ${selectedRow.jobId} ${formData.qcApproval}`);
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
    { header: 'Editing Type', key: 'editingType' },
    { header: 'Editor Assigned', key: 'editorAssigned' },
    { header: 'Editor Assigned By', key: 'editorAssignedBy' },
    { header: 'Number of Cuts Delivered 1', key: 'numCutsDelivered1' },
    { header: 'Time Consumption', key: 'timeConsumption' },
    { header: 'No. of Revisions Requested', key: 'numRevisions' },
    { header: 'Client Approval', key: 'clientApproval' },
    { header: 'Final Editing Status', key: 'finalEditingStatus' },
    { header: 'Remarks', key: 'editingRemarks' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} 
        onAction={handleOpenForm} actionLabel="QC Check" actionIcon={ShieldCheck}
        filters={filters}
      />
      {isFormOpen && (
        <EditingQCForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default EditingQCPending;
