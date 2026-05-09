import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import { getPMSData } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';

const SalesTeamHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.SALES_TEAM_HISTORY || 'salesTeamHistory'));
  }, []);

  const columns = [
    { header: 'Job Id', key: 'jobId' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Client', key: 'client' },
    { header: 'Sales Exec', key: 'salesExecutive' },
    { header: 'Date', key: 'jobDate' },
    { header: 'Status', key: 'status' }, // Placeholder if needed
    { header: 'Completed At', key: 'updatedAt' },
  ];

  return (
    <PMSTable 
      columns={columns} 
      data={data} 
      filters={filters}
    />
  );
};

export default SalesTeamHistory;
