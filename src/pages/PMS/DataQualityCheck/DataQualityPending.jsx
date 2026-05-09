import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import DataQualityForm from './DataQualityForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import { ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

const DataQualityPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.DATA_QUALITY_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    const nextModule = formData.qcStatus === 'Approved' ? STORAGE_KEYS.EDITING_PENDING : STORAGE_KEYS.RESHOOT_PENDING;
    
    movePMSRow(
      STORAGE_KEYS.DATA_QUALITY_PENDING,
      STORAGE_KEYS.DATA_QUALITY_HISTORY,
      selectedRow.id,
      nextModule,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.DATA_QUALITY_PENDING));
    setIsFormOpen(false);
    toast.success(`QC for ${selectedRow.jobId} ${formData.qcStatus}`);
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
    { header: 'Data Upload Mode', key: 'dataUploadMode' },
    { header: 'Collected Data Type', key: 'collectedDataType' },
    { header: 'Total Files Received', key: 'totalFilesReceived' },
    { header: 'Data Quality Verified', key: 'dataQualityVerified' },
    { header: 'Missing Data', key: 'missingData' },
    { header: 'Backup Created', key: 'backupCreated' },
    { header: 'Ops Verification Done', key: 'opsVerificationDone' },
    { header: 'Data Upload Status', key: 'dataUploadStatus' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} data={data} 
        onAction={handleOpenForm} actionLabel="QC Check" actionIcon={ShieldAlert}
        filters={filters}
      />
      {isFormOpen && (
        <DataQualityForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
      )}
    </>
  );
};

export default DataQualityPending;
