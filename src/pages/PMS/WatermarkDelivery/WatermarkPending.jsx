import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import WatermarkForm from './WatermarkForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import toast from 'react-hot-toast';

const WatermarkPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.WATERMARK_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    movePMSRow(
      STORAGE_KEYS.WATERMARK_PENDING,
      STORAGE_KEYS.WATERMARK_HISTORY,
      selectedRow.id,
      STORAGE_KEYS.PAYMENT_PENDING,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.WATERMARK_PENDING));
    setIsFormOpen(false);
    toast.success(`Watermark delivery for ${selectedRow.jobId} updated`);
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
    { header: 'Re-Edit QC Status', key: 'reEditQCStatus' },
    { header: 'Re-Edit QC Rating', key: 'reEditQCRating' },
    { header: 'Ops Remarks-7', key: 'opsRemarks7' },
  ];

  return (
    <>
      <PMSTable columns={columns} data={data} onAction={handleOpenForm} actionLabel="Open Form" title="Pending Watermark Delivery" filters={filters} />
      <WatermarkForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} rowData={selectedRow} onSave={handleSave} />
    </>
  );
};

export default WatermarkPending;
