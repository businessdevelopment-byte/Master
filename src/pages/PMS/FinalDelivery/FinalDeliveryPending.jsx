import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import FinalDeliveryForm from './FinalDeliveryForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import toast from 'react-hot-toast';

const FinalDeliveryPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.DELIVERY_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    movePMSRow(
      STORAGE_KEYS.DELIVERY_PENDING,
      STORAGE_KEYS.DELIVERY_HISTORY,
      selectedRow.id,
      null,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.DELIVERY_PENDING));
    setIsFormOpen(false);
    toast.success(`Final delivery for ${selectedRow.jobId} completed`);
  };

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
    { header: 'Payment Status', key: 'paymentCollectionStatus' },
    { header: 'Finance Confirmation', key: 'accountsConfirmation' },
    { header: 'Ops Remarks-9', key: 'opsRemarks9' },
  ];

  return (
    <>
      <PMSTable columns={columns} data={data} onAction={handleOpenForm} actionLabel="Open Form" title="Pending Final Delivery" filters={filters} />
      <FinalDeliveryForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
    </>
  );
};

export default FinalDeliveryPending;
