import React, { useState, useEffect } from 'react';
import PMSTable from '../../PMS/common/PMSTable';
import { getInfData } from '../utils/influencerStorage';
import { INFLUENCER_STORAGE_KEYS } from '../influencerConstants';

const DocumentPostHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getInfData(INFLUENCER_STORAGE_KEYS.DOCUMENT_POST_HISTORY));
  }, []);

  const columns = [
    { header: 'Job Card Number', key: 'jobCardNumber' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Project Name', key: 'projectName' },
    { header: 'Type', key: 'type' },
    { header: 'Influencer Name', key: 'influencerName' },
    { header: 'Post Status', key: 'postStatus' },
    { header: 'Link of Post', key: 'linkOfPost' },
    { header: 'Views', key: 'currentViews' },
    { header: 'Likes', key: 'likes' },
    { header: 'Comments', key: 'comments' },
    { header: 'Shares', key: 'shares' },
    { header: 'DB', key: 'db' },
    { header: 'Coordinator', key: 'projectCoordinatorName' },
    { header: 'PC Email', key: 'pcEmail' },
    { header: 'Remarks', key: 'remarks' },
    { header: 'Created Date', key: 'createdDate' },
    { header: 'Updated Date', key: 'updatedDate' },
    { header: 'Completed By', key: 'completedBy' },
    { header: 'Priority', key: 'priority' },
    { header: 'Status', key: 'status' },
  ];

  return (
    <PMSTable columns={columns} data={data} filters={filters} title="Document Post History" />
  );
};

export default DocumentPostHistory;
