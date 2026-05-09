import React from 'react';
import PMSModuleLayout from '../common/PMSModuleLayout';
import WatermarkPending from './WatermarkPending';
import WatermarkHistory from './WatermarkHistory';

const WatermarkDelivery = () => {
  return (
    <PMSModuleLayout 
      title="Watermark Delivery"
      pendingComponent={<WatermarkPending />}
      historyComponent={<WatermarkHistory />}
    />
  );
};

export default WatermarkDelivery;
