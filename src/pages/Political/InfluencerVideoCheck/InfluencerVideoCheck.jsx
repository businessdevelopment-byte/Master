import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import InfluencerVideoPending from './InfluencerVideoPending';
import InfluencerVideoHistory from './InfluencerVideoHistory';

const InfluencerVideoCheck = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Influencer Video Check"
      pendingComponent={<InfluencerVideoPending filters={filters} />}
      historyComponent={<InfluencerVideoHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default InfluencerVideoCheck;
