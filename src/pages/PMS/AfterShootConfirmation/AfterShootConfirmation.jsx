import React, { useState } from 'react';
import PMSModuleLayout from '../common/PMSModuleLayout';
import AfterShootPending from './AfterShootPending';
import AfterShootHistory from './AfterShootHistory';

const AfterShootConfirmation = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });
  return (
    <PMSModuleLayout 
      title="After Shoot Confirmation & Feedback"
      pendingComponent={<AfterShootPending filters={filters} />}
      historyComponent={<AfterShootHistory filters={filters} />}
      filters={filters} setFilters={setFilters}
    />
  );
};

export default AfterShootConfirmation;
