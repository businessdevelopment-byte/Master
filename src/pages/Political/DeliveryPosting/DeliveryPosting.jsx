import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import DeliveryPostingPending from './DeliveryPostingPending';
import DeliveryPostingHistory from './DeliveryPostingHistory';

const DeliveryPosting = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Delivery / Posting"
      pendingComponent={<DeliveryPostingPending filters={filters} />}
      historyComponent={<DeliveryPostingHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default DeliveryPosting;
