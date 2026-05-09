import React, { useState } from 'react';
import PMSModuleLayout from '../common/PMSModuleLayout';
import ReEditQCPending from './ReEditQCPending';
import ReEditQCHistory from './ReEditQCHistory';

const ReEditQC = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });
  return (
    <PMSModuleLayout 
      title="Re-Editing QC"
      pendingComponent={<ReEditQCPending filters={filters} />}
      historyComponent={<ReEditQCHistory filters={filters} />}
      filters={filters} setFilters={setFilters}
    />
  );
};

export default ReEditQC;
