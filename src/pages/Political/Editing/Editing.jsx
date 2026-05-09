import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import EditingPending from './EditingPending';
import EditingHistory from './EditingHistory';

const Editing = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Editing"
      pendingComponent={<EditingPending filters={filters} />}
      historyComponent={<EditingHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default Editing;
