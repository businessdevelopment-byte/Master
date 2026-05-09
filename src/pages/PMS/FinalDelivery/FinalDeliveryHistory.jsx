import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import { getPMSData } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';

const FinalDeliveryHistory = ({ filters }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.DELIVERY_HISTORY));
  }, []);

  const columns = [
    { header: 'Job Id', key: 'jobId' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Client', key: 'client' },
    { header: 'Job Genre', key: 'jobGenre' },
    { header: 'Custom Id', key: 'customId' },
    { header: 'Select Sales Executive', key: 'salesExecutive' },
    { header: 'Job Date', key: 'jobDate' },
    { header: 'Delivery Date (On/Before)', key: 'deliveryDate' },
    { header: 'Job City', key: 'jobCity' },
    { header: 'POC Name', key: 'pocName' },
    { header: 'POC Contact', key: 'pocContact' },
    { header: 'Delivery Status', key: 'deliveryFinalStatus' },
    { header: 'Closure Status', key: 'fullJobClosure' },
    { header: 'Ops Remarks-9', key: 'opsRemarks9' },
  ];

  return (
    <PMSTable columns={columns} data={data} title="Final Delivery History" filters={filters} />
  );
};

export default FinalDeliveryHistory;
