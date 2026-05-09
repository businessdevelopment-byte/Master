import React from 'react';
import PMSModuleLayout from '../common/PMSModuleLayout';
import FinalDeliveryPending from './FinalDeliveryPending';
import FinalDeliveryHistory from './FinalDeliveryHistory';

const FinalDelivery = () => {
  return (
    <PMSModuleLayout 
      title="Final Delivery"
      pendingComponent={<FinalDeliveryPending />}
      historyComponent={<FinalDeliveryHistory />}
    />
  );
};

export default FinalDelivery;
