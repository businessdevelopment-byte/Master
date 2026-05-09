import React, { useState } from 'react';
import PMSModuleLayout from '../common/PMSModuleLayout';
import SalesTeamPending from './SalesTeamPending';
import SalesTeamHistory from './SalesTeamHistory';

const SalesTeam = () => {
  const [filters, setFilters] = useState({
    searchQuery: '',
    fromDate: '',
    toDate: ''
  });

  return (
    <PMSModuleLayout 
      title="Sales Team"
      pendingComponent={<SalesTeamPending filters={filters} />}
      historyComponent={<SalesTeamHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default SalesTeam;
