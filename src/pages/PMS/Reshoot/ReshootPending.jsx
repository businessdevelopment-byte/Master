import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import ReshootForm from './ReshootForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import { PlusCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const ReshootPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.RESHOOT_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    movePMSRow(
      STORAGE_KEYS.RESHOOT_PENDING,
      STORAGE_KEYS.RESHOOT_HISTORY,
      selectedRow.id,
      STORAGE_KEYS.SALES_TEAM,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.RESHOOT_PENDING));
    setIsFormOpen(false);
    toast.success(`Reshoot card for ${selectedRow.jobId} created`);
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
    { header: 'Data Collection Verified by Ops', key: 'dataVerifiedByOps' },
    { header: 'Data Shared with Creative Team for QC', key: 'dataSharedWithCreative' },
    { header: 'Creative Team Feedback Rating (Avg)', key: 'creativeFeedbackRating' },
    { header: 'QC Check Approval Status', key: 'qcApprovalStatus' },
    { header: 'Reshoot Required', key: 'reshootRequired' },
    { header: 'Action Taken Against Photographer for Bad Data', key: 'actionBadData' },
    { header: 'QC Remarks', key: 'qcRemarks' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} 
        onAction={handleOpenForm} actionLabel="Create Jobcard" actionIcon={PlusCircle}
        filters={filters}
      />
      {isFormOpen && (
        <ReshootForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default ReshootPending;
