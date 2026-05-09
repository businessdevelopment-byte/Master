import React, { useState } from 'react';
import PMSModuleLayout from '../common/PMSModuleLayout';
import DuringShootPending from './DuringShootPending';
import DuringShootHistory from './DuringShootHistory';

const DuringShootFeedback = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });
  return (
    <PMSModuleLayout 
      title="During Shoot Feedback"
      pendingComponent={<DuringShootPending filters={filters} />}
      historyComponent={<DuringShootHistory filters={filters} />}
      filters={filters} setFilters={setFilters}
    />
  );
};

export default DuringShootFeedback;
