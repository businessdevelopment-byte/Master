import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import { getPMSData } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';

const DataQualityHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.DATA_QUALITY_HISTORY));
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
    { header: 'Data Collection Verified by Ops', key: 'dataVerifiedByOps' },
    { header: 'Data Shared with Creative Team for QC', key: 'dataSharedWithCreative' },
    { header: 'Creative Team Feedback Rating (Avg)', key: 'creativeFeedbackRating' },
    { header: 'QC Check Approval Status', key: 'qcApprovalStatus' },
    { header: 'Reshoot Required', key: 'reshootRequired' },
    { header: 'Action Taken Against Photographer for Bad Data', key: 'actionBadData' },
    { header: 'QC Remarks', key: 'qcRemarks' },
  ];

  return (
    <PMSTable columns={columns} data={data} filters={filters} title="Data Quality History" />
  );
};

export default DataQualityHistory;
