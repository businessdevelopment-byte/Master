export const generateDummyData = () => {
  const jobGenres = ['Wedding', 'Pre-Wedding', 'Maternity', 'Birthday', 'Corporate', 'Fashion'];
  const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Goa', 'Jaipur', 'Varanasi', 'Udaipur', 'Chennai', 'Kolkata', 'Hyderabad'];
  const salesExecutives = ['Shubham Choubey', 'Vaibhavi Agrahari', 'Amit Kumar', 'Priya Singh', 'Rahul Sharma'];
  const deliverables = ['Photos', 'Video', 'Both', 'Album', 'Cinematic Video'];
  const editors = ['Vinayak', 'Arjun', 'Sonal', 'Karan', 'Megha'];

  // We want roughly 30 pending and 30 history per step.
  // Total steps = 14. 14 * 60 = 840 rows minimum. Let's do 1000.
  
  return Array.from({ length: 1000 }).map((_, i) => {
    const id = i + 1;
    const jobId = `JOB-${String(id).padStart(3, '0')}`;
    const projectId = `PID-${String(Math.ceil(id / 2)).padStart(3, '0')}`;
    const date = new Date(2026, 4, 10 + (i % 20)).toLocaleDateString('en-GB');
    const deliveryDate = new Date(2026, 4, 20 + (i % 20)).toLocaleDateString('en-GB');
    
    // Determine which step this row is currently at (0 to 13)
    // 1000 / 14 steps ~= 71 rows per step.
    // Let's divide 1000 into blocks of 70.
    const stepIndex = Math.floor(i / 70) % 14;
    // Within each block, first 35 are Pending, next 35 are History (Completed at that step)
    const isHistory = (i % 70) >= 35;

    const row = {
      id: `pms-${id}`,
      timestamp: new Date().toISOString(),
      jobId,
      projectId,
      client: `Client ${id}`,
      jobGenre: jobGenres[i % jobGenres.length],
      customIdName: 'Booking Id',
      customId: `FB-26-${1000 + id}`,
      salesExecutive: salesExecutives[i % salesExecutives.length],
      jobDate: date,
      deliveryDate: deliveryDate,
      jobTime: '10:00 AM',
      pocName: `POC ${id}`,
      pocContact: `9876543${String(id).padStart(3, '0')}`,
      pocWhatsApp: `9876543${String(id).padStart(3, '0')}`,
      pocEmail: `poc${id}@example.com`,
      poc2ndEmail: `alt${id}@example.com`,
      jobCity: cities[i % cities.length],
      jobShootAddress: `Address ${id}, ${cities[i % cities.length]}`,
      jobSpecification: `Detailed instructions for ${jobId}`,
      deliverables: deliverables[i % deliverables.length],
      
      // Default values for all steps (set as Completed for steps before stepIndex)
      jobSharedWithOps: stepIndex > 0 ? 'Yes' : (stepIndex === 0 && isHistory ? 'Yes' : 'No'),
      status1: stepIndex > 1 ? 'Completed' : (stepIndex === 1 && isHistory ? 'Completed' : 'Pending'),
      status2: stepIndex > 2 ? 'Completed' : (stepIndex === 2 && isHistory ? 'Completed' : 'Pending'),
      afterShootStatus: stepIndex > 3 ? 'Completed' : (stepIndex === 3 && isHistory ? 'Completed' : 'Pending'),
      collectionStatus: stepIndex > 4 ? 'Collected' : (stepIndex === 4 && isHistory ? 'Collected' : 'Pending'),
      qcApprovalStatus: stepIndex > 5 ? 'Approved' : (stepIndex === 5 && isHistory ? 'Approved' : 'Pending'),
      newJobCreated: stepIndex > 6 ? 'Yes' : (stepIndex === 6 && isHistory ? 'Yes' : 'No'),
      finalEditingStatus: stepIndex > 7 ? 'Completed' : (stepIndex === 7 && isHistory ? 'Completed' : 'Pending'),
      editQCStatus: stepIndex > 8 ? 'Approved' : (stepIndex === 8 && isHistory ? 'Approved' : 'Pending'),
      finalReEditingStatus: stepIndex > 9 ? 'Completed' : (stepIndex === 9 && isHistory ? 'Completed' : 'Pending'),
      reEditQCStatus: stepIndex > 10 ? 'Approved' : (stepIndex === 10 && isHistory ? 'Approved' : 'Pending'),
      deliveryStatus: stepIndex > 11 ? 'Delivered' : (stepIndex === 11 && isHistory ? 'Delivered' : 'Pending'),
      paymentCollectionStatus: stepIndex > 12 ? 'Collected' : (stepIndex === 12 && isHistory ? 'Collected' : 'Pending'),
      deliveryFinalStatus: stepIndex > 13 ? 'Delivered' : (stepIndex === 13 && isHistory ? 'Delivered' : 'Pending'),

      // Fill in some dummy data for fields
      photographerReached: 'Yes',
      clientReached: 'Yes',
      delayRemarks: 'None',
      initialFeedback: 'Good',
      photographerFeedback1: 'Ready',
      totalShootDays: '1',
      shootDayNumber: '1',
      photographerFeedback2: 'Ongoing',
      photographerGrooming: 'Excellent',
      shootCompleted: 'Yes',
      photographerSignOff: 'Yes',
      clientConfirmation: 'Yes',
      collectionMode: 'Online',
      numFilesCollected: '450',
      sharedWithCreative: 'Yes',
      qualityCheckDone: 'Yes',
      dataVerifiedByOps: 'Yes',
      creativeFeedbackRating: '4.8',
      reshootRequired: 'No',
      editingType: 'Both',
      editorAssigned: editors[i % editors.length],
      editorAssignedBy: 'Ops Lead',
      numCutsDelivered1: '1',
      timeConsumption: '04:30',
      numRevisions: '0',
      clientApproval: 'Yes',
      qcDoneBy: 'QC Team',
      qcRating: '5',
      qcApproval: 'Approved',
      issuesFound: 'None',
      sentBackReEdit1: 'No',
      finalNumEdits: '1',
      finalClientApproval1: 'Yes',
      reEditorAssigned: editors[(i+1) % editors.length],
      reAssignedBy: 'Ops Lead',
      numCutsDelivered2: '1',
      reEditQCStatus: 'Approved',
      reEditQCRating: '5',
      watermarkStatus: 'Sent',
      watermarkSharedDate: date,
      deliveryMethod: 'WhatsApp',
      remainingPaymentStatus: 'Completed',
      invoiceShared: 'Yes',
      invoiceNumber: `INV-${2000 + id}`,
      paymentMethod: 'Online',
      transactionDate: date,
      transactionId: `TXN${9000 + id}`,
      accountsConfirmation: 'Confirmed',
      finalLinkShared: 'Yes',
      finalLinkURL: `https://vsnapu.com/gallery/${jobId}`,
      allDeliverablesShared: 'Yes',
      clientReviewProduct: 'Good',
      googleReview: 'Yes',
      fullJobClosure: 'Closed',
      finalMemberAssigned: 'Accounts Team',
      opsRemarks1: 'OK',
      opsRemarks2: 'OK',
      opsRemarks3: 'OK',
      opsRemarks4: 'OK',
      opsRemarks5: 'OK',
      opsRemarks6: 'OK',
      opsRemarks7: 'OK',
      opsRemarks8: 'OK',
      opsRemarks9: 'OK',
      editingRemarks: 'Perfect',
      reEditRemarks: 'Done',
      reEditQCFeedback: 'Good'
    };

    return row;
  });
};
