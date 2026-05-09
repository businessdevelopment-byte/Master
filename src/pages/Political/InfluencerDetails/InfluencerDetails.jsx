import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import InfluencerDetailsPending from './InfluencerDetailsPending';
import InfluencerDetailsHistory from './InfluencerDetailsHistory';

const InfluencerDetails = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Influencer Details"
      pendingComponent={<InfluencerDetailsPending filters={filters} />}
      historyComponent={<InfluencerDetailsHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default InfluencerDetails;
