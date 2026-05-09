import React, { useState } from 'react';
import PMSModuleLayout from '../common/PMSModuleLayout';
import DataQualityPending from './DataQualityPending';
import DataQualityHistory from './DataQualityHistory';

const DataQualityCheck = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });
  return (
    <PMSModuleLayout 
      title="Data Quality Check"
      pendingComponent={<DataQualityPending filters={filters} />}
      historyComponent={<DataQualityHistory filters={filters} />}
      filters={filters} setFilters={setFilters}
    />
  );
};

export default DataQualityCheck;
