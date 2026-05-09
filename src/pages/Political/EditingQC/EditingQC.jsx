import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import EditingQCPending from './EditingQCPending';
import EditingQCHistory from './EditingQCHistory';

const EditingQC = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Editing QC"
      pendingComponent={<EditingQCPending filters={filters} />}
      historyComponent={<EditingQCHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default EditingQC;
