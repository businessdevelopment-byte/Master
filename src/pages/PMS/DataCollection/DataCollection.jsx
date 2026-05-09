import React, { useState } from 'react';
import PMSModuleLayout from '../common/PMSModuleLayout';
import DataCollectionPending from './DataCollectionPending';
import DataCollectionHistory from './DataCollectionHistory';

const DataCollection = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });
  return (
    <PMSModuleLayout 
      title="Data Collection From Photographer"
      pendingComponent={<DataCollectionPending filters={filters} />}
      historyComponent={<DataCollectionHistory filters={filters} />}
      filters={filters} setFilters={setFilters}
    />
  );
};

export default DataCollection;
