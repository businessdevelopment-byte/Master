import React, { useState } from 'react';
import PMSModuleLayout from '../common/PMSModuleLayout';
import ReportingCheckPending from './ReportingCheckPending';
import ReportingCheckHistory from './ReportingCheckHistory';

const ReportingCheck = () => {
  const [filters, setFilters] = useState({
    searchQuery: '',
    fromDate: '',
    toDate: ''
  });

  return (
    <PMSModuleLayout 
      title="Photographer and Client Reporting Check"
      pendingComponent={<ReportingCheckPending filters={filters} />}
      historyComponent={<ReportingCheckHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default ReportingCheck;
