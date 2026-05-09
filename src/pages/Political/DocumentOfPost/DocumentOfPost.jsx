import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import DocumentPostPending from './DocumentPostPending';
import DocumentPostHistory from './DocumentPostHistory';

const DocumentPost = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Document Of Post"
      pendingComponent={<DocumentPostPending filters={filters} />}
      historyComponent={<DocumentPostHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default DocumentPost;
