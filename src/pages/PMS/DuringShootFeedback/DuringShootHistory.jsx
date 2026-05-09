import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import { getPMSData } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';

const DuringShootHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.DURING_SHOOT_HISTORY));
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
    { header: 'Shoot Day Number', key: 'shootDayNumber' },
    { header: 'Photographer Feedback 2', key: 'photographerFeedback2' },
    { header: 'Client Feedback', key: 'clientFeedback' },
    { header: 'Photographer Grooming', key: 'photographerGrooming' },
    { header: 'Photo Attachment', key: 'photoAttachment' },
    { header: 'Issues Identified', key: 'issuesIdentified' },
    { header: 'Corrective Action Taken', key: 'correctiveAction' },
    { header: 'Status-2', key: 'status2' },
    { header: 'Ops Remarks-2', key: 'opsRemarks2' },
  ];

  return (
    <PMSTable columns={columns} data={data} filters={filters} title="During Shoot History" />
  );
};

export default DuringShootHistory;
