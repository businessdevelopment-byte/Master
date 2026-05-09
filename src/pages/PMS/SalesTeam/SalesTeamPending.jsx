import React, { useState, useEffect } from 'react';
import PMSTable from '../common/PMSTable';
import SalesTeamForm from './SalesTeamForm';
import { generateDummyData } from '../utils/dummyData';
import { getPMSData, savePMSData, movePMSRow } from '../pmsStorage';
import { STORAGE_KEYS } from '../pmsConstants';
import { Send } from 'lucide-react';
import toast from 'react-hot-toast';

const SalesTeamPending = ({ filters }) => {
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    const existingData = getPMSData(STORAGE_KEYS.SALES_TEAM);
    if (existingData.length === 0) {
      const dummy = generateDummyData();
      savePMSData(STORAGE_KEYS.SALES_TEAM, dummy);
      setData(dummy);
    } else {
      setData(existingData);
    }
  }, []);

  const handleAction = (row) => {
    setSelectedRow(row);
    setIsFormOpen(true);
  };

  const handleSave = (formData) => {
    movePMSRow(
      STORAGE_KEYS.SALES_TEAM, 
      STORAGE_KEYS.SALES_TEAM_HISTORY || 'salesTeamHistory', // Fallback if not in constants
      selectedRow.id,
      STORAGE_KEYS.REPORTING_CHECK_PENDING,
      formData
    );
    setData(getPMSData(STORAGE_KEYS.SALES_TEAM));
    setIsFormOpen(false);
    toast.success(`Job ${selectedRow.jobId} moved to Reporting Check`);
  };

  const columns = [
    { header: 'Timestamp', key: 'timestamp' },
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
    { header: 'POC 2nd E-mail', key: 'poc2ndEmail' },
    { header: 'Job City', key: 'jobCity' },
    { header: 'Job Shoot Address', key: 'jobShootAddress' },
    { header: 'Job Specification / Instructions', key: 'jobSpecification' },
    { header: 'Deliverables', key: 'deliverables' },
  ];

  return (
    <>
      <PMSTable 
        columns={columns} 
        data={data} 
        onAction={handleAction} 
        actionLabel="Move to Reporting" 
        actionIcon={Send}
        filters={filters}
      />
      {isFormOpen && (
        <SalesTeamForm 
          isOpen={isFormOpen} 
          onClose={() => setIsFormOpen(false)} 
          rowData={selectedRow} 
          onSave={handleSave}
        />
      )}
    </>
  );
};

export default SalesTeamPending;
