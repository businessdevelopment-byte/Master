import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import VoiceOverPending from './VoiceOverPending';
import VoiceOverHistory from './VoiceOverHistory';

const VoiceOver = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="VoiceOver"
      pendingComponent={<VoiceOverPending filters={filters} />}
      historyComponent={<VoiceOverHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default VoiceOver;
