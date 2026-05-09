import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import PaymentForm from './PaymentForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import toast from 'react-hot-toast';

const PaymentPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.PAYMENT_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    movePMSRow(
      STORAGE_KEYS.PAYMENT_PENDING,
      STORAGE_KEYS.PAYMENT_HISTORY,
      selectedRow.id,
      STORAGE_KEYS.DELIVERY_PENDING,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.PAYMENT_PENDING));
    setIsFormOpen(false);
    toast.success(`Payment collection for ${selectedRow.jobId} updated`);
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
    { header: 'Watermark Applied', key: 'watermarkApplied' },
    { header: 'Client Approval Status', key: 'clientApprovalStatus' },
    { header: 'Ops Remarks-8', key: 'opsRemarks8' },
  ];

  return (
    <>
      <PMSTable columns={columns} data={data} onAction={handleOpenForm} actionLabel="Open Form" title="Pending Payment Collection" filters={filters} />
      <PaymentForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
    </>
  );
};

export default PaymentPending;
