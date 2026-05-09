import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import ReportingCheckForm from './ReportingCheckForm';
import { getPMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import { UserCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const ReportingCheckPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setData(getPMSData(STORAGE_KEYS.REPORTING_CHECK_PENDING));
  }, []);

  const handleOpenForm = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    movePMSRow(
      STORAGE_KEYS.REPORTING_CHECK_PENDING,
      STORAGE_KEYS.REPORTING_CHECK_HISTORY,
      selectedRow.id,
      STORAGE_KEYS.DURING_SHOOT_PENDING,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.REPORTING_CHECK_PENDING));
    setIsFormOpen(false);
    toast.success(`Reporting check for ${selectedRow.jobId} completed`);
  };

  const columns = [
    { header: 'Job Id', key: 'jobId' },
    { header: 'Project Id', key: 'projectId' },
    { header: 'Client', key: 'client' },
    { header: 'Job Genre', key: 'jobGenre' },
    { header: 'Custom Id Name', key: 'customIdName' },
    { header: 'Custom Id', key: 'customId' },
    { header: 'Select Sales Executive', key: 'salesExecutive' },
    { header: 'Job Date', key: 'jobDate' },
    { header: 'Delivery Date (On/Before)', key: 'deliveryDate' },
    { header: 'Job Time', key: 'jobTime' },
    { header: 'POC Name', key: 'pocName' },
    { header: 'POC Contact', key: 'pocContact' },
    { header: 'POC WhatsApp', key: 'pocWhatsApp' },
    { header: 'POC E-mail', key: 'pocEmail' },
    { header: 'Job City', key: 'jobCity' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} 
        data={data} 
        onAction={handleOpenForm} 
        actionLabel="Verify Arrival" 
        actionIcon={UserCheck}
        filters={filters}
      />
      {isFormOpen && (
        <ReportingCheckForm 
          isOpen={isFormOpen} 
          onClose={() => setIsFormOpen(false)} 
          rowData={selectedRow} 
          onSave={handleSave} 
        />
      )}
    </>
  );
};

export default ReportingCheckPending;
