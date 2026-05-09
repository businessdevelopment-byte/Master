import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import SendScriptPending from './SendScriptPending';
import SendScriptHistory from './SendScriptHistory';

const SendScript = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Send Script"
      pendingComponent={<SendScriptPending filters={filters} />}
      historyComponent={<SendScriptHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default SendScript;
