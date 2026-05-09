import React, { useState } from 'react';
import PMSModuleLayout from '../../PMS/common/PMSModuleLayout';
import JobCardsPending from './JobCardsPending';
import JobCardsHistory from './JobCardsHistory';

const JobCards = () => {
  const [filters, setFilters] = useState({ searchQuery: '', fromDate: '', toDate: '' });

  return (
    <PMSModuleLayout 
      title="Job Cards"
      pendingComponent={<JobCardsPending filters={filters} />}
      historyComponent={<JobCardsHistory filters={filters} />}
      filters={filters}
      setFilters={setFilters}
    />
  );
};

export default JobCards;
