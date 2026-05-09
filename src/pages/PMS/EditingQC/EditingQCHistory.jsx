import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import { getPMSData } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';

const EditingQCHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.EDITING_QC_HISTORY));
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
    { header: 'Reshoot Reason', key: 'reshootReason' },
    { header: 'New Job Created', key: 'newJobCreated' },
    { header: 'New Job Id', key: 'newJobId' },
    { header: 'QC Done By', key: 'qcDoneBy' },
    { header: 'QC Rating (Avg)', key: 'qcRating' },
    { header: 'QC Approval', key: 'qcApproval' },
    { header: 'Issues Found', key: 'issuesFound' },
    { header: 'QC Feedback Summary', key: 'qcFeedbackSummary' },
    { header: 'Sent Back for Re-Edit 1', key: 'sentBackReEdit1' },
    { header: 'Edit QC Status', key: 'editQCStatus' },
    { header: 'Final Number of Edits', key: 'finalNumEdits' },
    { header: 'Final Client Approval 1', key: 'finalClientApproval1' },
    { header: 'Ops Remarks 5', key: 'opsRemarks5' },
  ];

  return (
    <PMSTable columns={columns} data={data} filters={filters} title="Editing QC History" />
  );
};

export default EditingQCHistory;
