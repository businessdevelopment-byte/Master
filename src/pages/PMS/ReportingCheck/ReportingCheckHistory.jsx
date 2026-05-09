import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import { getPMSData } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';

const ReportingCheckHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.REPORTING_CHECK_HISTORY));
  }, []);

  const columns = [
    { header: 'Job Id', key: 'jobId' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Client', key: 'client' },
    { header: 'Job Genre', key: 'jobGenre' },
    { header: 'Custom Id Name', key: 'customIdName' },
    { header: 'Custom Id', key: 'customId' },
    { header: 'Select Sales Executive', key: 'salesExecutive' },
    { header: 'Job Date', key: 'jobDate' },
    { header: 'Delivery Date (On/Before)', key: 'deliveryDate' },
    { header: 'Job Time', key: 'jobTime' },
    { header: 'POC Name', key: 'pocName' },
    { header: 'POC Contact', key: 'pocContact' },
    { header: 'Photographer Reached', key: 'photographerReached' },
    { header: 'Client Reached', key: 'clientReached' },
    { header: 'Photographer / Client Delay Remarks', key: 'delayRemarks' },
    { header: 'Initial Client Feedback Summary', key: 'initialFeedback' },
    { header: 'Photographer Feedback 1', key: 'photographerFeedback1' },
    { header: 'Ops Remarks-1', key: 'opsRemarks1' },
    { header: 'Status-1', key: 'status1' },
  ];

  return (
    <PMSTable columns={columns} data={data} filters={filters} title="Reporting Check History" />
  );
};

export default ReportingCheckHistory;
