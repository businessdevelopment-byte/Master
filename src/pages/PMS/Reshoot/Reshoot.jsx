import React, { useState } from 'react';
import PMSModuleLayout from '../common/PMSModuleLayout';
import ReshootPending from './ReshootPending';
import ReshootHistory from './ReshootHistory';

const Reshoot = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });
  return (
    <PMSModuleLayout 
      title="Create New Jobcard (Reshoot)"
      pendingComponent={<ReshootPending filters={filters} />}
      historyComponent={<ReshootHistory filters={filters} />}
      filters={filters} setFilters={setFilters}
    />
  );
};

export default Reshoot;
