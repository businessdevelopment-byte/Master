import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import ReQCPending from './ReQCPending';
import ReQCHistory from './ReQCHistory';

const ReQC = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Re-QC"
      pendingComponent={<ReQCPending filters={filters} />}
      historyComponent={<ReQCHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default ReQC;
