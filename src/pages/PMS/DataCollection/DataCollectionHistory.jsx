import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import { getPMSData } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';

const DataCollectionHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.DATA_COLLECTION_HISTORY));
  }, []);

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
    <PMSTable columns={columns} data={data} filters={filters} title="Data Collection History" />
  );
};

export default DataCollectionHistory;
