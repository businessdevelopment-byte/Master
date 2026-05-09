import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import ScriptApprovalPending from './ScriptApprovalPending';
import ScriptApprovalHistory from './ScriptApprovalHistory';

const ScriptApproval = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Script Approval"
      pendingComponent={<ScriptApprovalPending filters={filters} />}
      historyComponent={<ScriptApprovalHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default ScriptApproval;
