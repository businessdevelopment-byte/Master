import React from 'react';
import PMSModuleLayout from '../common/PMSModuleLayout';
import PaymentPending from './PaymentPending';
import PaymentHistory from './PaymentHistory';

const PaymentCollection = () => {
  return (
    <PMSModuleLayout 
      title="Payment Collection"
      pendingComponent={<PaymentPending />}
      historyComponent={<PaymentHistory />}
    />
  );
};

export default PaymentCollection;
