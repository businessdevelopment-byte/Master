import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import ScriptWritingPending from './ScriptWritingPending';
import ScriptWritingHistory from './ScriptWritingHistory';

const ScriptWriting = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Script Writing"
      pendingComponent={<ScriptWritingPending filters={filters} />}
      historyComponent={<ScriptWritingHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default ScriptWriting;
