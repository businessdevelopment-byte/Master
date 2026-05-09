import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import ShootingPending from './ShootingPending';
import ShootingHistory from './ShootingHistory';

const Shooting = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Shooting / Clipping"
      pendingComponent={<ShootingPending filters={filters} />}
      historyComponent={<ShootingHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default Shooting;
