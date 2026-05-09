import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import { getPMSData } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';

const AfterShootHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.AFTER_SHOOT_HISTORY));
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
    { header: 'Total Shoot Days', key: 'totalShootDays' },
    { header: 'Shoot Completed', key: 'shootCompleted' },
    { header: 'Photographer Sign-off Received', key: 'photographerSignOff' },
    { header: 'Client Confirmation Received', key: 'clientConfirmation' },
    { header: 'Equipment / Coverage Issues', key: 'equipmentIssues' },
    { header: 'Pending Coverage', key: 'pendingCoverage' },
    { header: 'Feedback Video of Client', key: 'feedbackVideo' },
    { header: 'Reason for not taking Client Review', key: 'noReviewReason' },
    { header: 'After-Shoot Status', key: 'afterShootStatus' },
    { header: 'Ops Remarks-3', key: 'opsRemarks3' },
  ];

  return (
    <PMSTable columns={columns} data={data} filters={filters} title="After Shoot History" />
  );
};

export default AfterShootHistory;
