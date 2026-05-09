import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import ReEditPending from './ReEditPending';
import ReEditHistory from './ReEditHistory';

const ReEdit = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Re-Edit"
      pendingComponent={<ReEditPending filters={filters} />}
      historyComponent={<ReEditHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default ReEdit;
