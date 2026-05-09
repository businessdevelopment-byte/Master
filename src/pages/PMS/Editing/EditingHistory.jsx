import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import { getPMSData } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';

const EditingHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.EDITING_HISTORY));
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
    <PMSTable columns={columns} data={data} filters={filters} title="Editing History" />
  );
};

export default EditingHistory;
