export const generateInfluencerDummyData = () => {
  const data = [];
  const types = ['Promotional', 'Political', 'Social Media', 'Documentary', 'Short Clip'];
  const voiceovers = ['Male', 'Female', 'AI Generated', 'Both', 'None'];
  const statuses = ['Pending', 'Completed', 'Approved', 'Rejected', 'In Progress', 'Shared', 'Received', 'Posted'];
  const priorities = ['High', 'Medium', 'Low', 'Urgent'];
  const platforms = ['Instagram', 'YouTube', 'Facebook', 'Twitter', 'WhatsApp'];
  const editors = ['Rahul Sharma', 'Priya Patel', 'Amit Verma', 'Sneha Reddy', 'Vikram Singh'];
  const coordinators = ['Anjali Gupta', 'Karan Malhotra', 'Sunita Rao', 'Rajesh Kumar', 'Deepak Jain'];
  const stages = [
    'Job Cards', 'Influencer Details', 'Script Writing', 'Script Approval', 
    'Send Script', 'Shooting', 'VoiceOver', 'Editing', 'Editing QC', 
    'Re-Edit', 'Re-QC', 'Influencer Video Check', 'Delivery Posting', 'Document Of Post'
  ];

  for (let i = 1; i <= 1000; i++) {
    const stageIndex = Math.floor((i - 1) / 70);
    const currentStage = stages[stageIndex % stages.length];
    
    data.push({
      id: i,
      jobCardNumber: `JC-INF-${1000 + i}`,
      projectId: `PRJ-${2000 + i}`,
      projectName: `Campaign ${String.fromCharCode(65 + (i % 26))} ${i % 10}`,
      type: types[i % types.length],
      voiceover: voiceovers[i % voiceovers.length],
      ideaDetails: `Campaign strategy and execution details for ${currentStage} - sequence ${i}`,
      influencerName: `Influencer ${i}`,
      editorName: editors[i % editors.length],
      voiceoverPersonName: `VO Artist ${i % 10 + 1}`,
      projectCoordinatorName: coordinators[i % coordinators.length],
      pcEmail: `coordinator${i % 5 + 1}@vsnap.com`,
      status: statuses[i % statuses.length],
      attachmentLink: `https://drive.google.com/file/${i}`,
      fileUpload: `document_${i}.pdf`,
      remarks: `System generated record for ${currentStage}. High priority campaign.`,
      createdDate: new Date(Date.now() - Math.random() * 1000000000).toISOString().split('T')[0],
      updatedDate: new Date().toISOString().split('T')[0],
      currentStage: currentStage,
      priority: priorities[i % priorities.length],
      
      // Step Specific Fields
      linkOfChannel: `https://youtube.com/c/influencer${i}`,
      price: Math.floor(Math.random() * 50000) + 5000,
      influencerContact: `+91 98765 432${(i % 100).toString().padStart(2, '0')}`,
      instagramId: `@influencer_${i}`,
      youtubeChannel: `Influencer Official ${i}`,
      
      scriptWritingStatus: i % 2 === 0 ? 'Completed' : 'Pending',
      scriptAttachmentLink: `https://docs.google.com/script/${i}`,
      scriptFileUpload: `script_v${i % 3 + 1}.docx`,
      scriptNotes: `Script focus on demographic ${i % 5}`,
      writerName: `Writer ${i % 15 + 1}`,
      
      approvalStatus: i % 3 === 0 ? 'Approved' : 'Pending',
      approvedBy: coordinators[i % coordinators.length],
      approvalNotes: `Looks good, approved for production.`,
      
      sendStatus: i % 2 === 0 ? 'Sent' : 'Pending',
      sharedPlatform: platforms[i % platforms.length],
      sharedBy: coordinators[i % coordinators.length],
      
      shootingStatus: i % 2 === 0 ? 'Completed' : 'Pending',
      shootingAttachmentLink: `https://raw.footage/clip/${i}`,
      shootingFileUpload: `raw_video_${i}.mp4`,
      shootDate: new Date().toISOString().split('T')[0],
      shootLocation: `Studio ${i % 10 + 1}, Mumbai`,
      
      voiceoverStatus: i % 2 === 0 ? 'Completed' : 'Pending',
      voiceoverLink: `https://audio.link/vo/${i}`,
      voiceoverFileUpload: `vo_final_${i}.wav`,
      voiceoverArtist: `VO Pro ${i % 10}`,
      language: i % 3 === 0 ? 'Hindi' : 'English',
      
      editingStatus: i % 2 === 0 ? 'Completed' : 'In Progress',
      videoLink: `https://vimeo.com/edit/${i}`,
      videoFileUpload: `master_edit_${i}.mov`,
      assignedEditor: editors[i % editors.length],
      editingSoftware: i % 2 === 0 ? 'Premiere Pro' : 'DaVinci Resolve',
      
      qcStatus: i % 4 === 0 ? 'Approved' : 'Rejected',
      qcDoneBy: `QC Lead ${i % 5 + 1}`,
      qcRating: `${(i % 5) + 1}/5`,
      qcFeedback: `Video quality is excellent, transitions are smooth.`,
      
      reEditStatus: i % 2 === 0 ? 'Completed' : 'Pending',
      reEditReason: `Color correction needed in second half.`,
      
      reQCStatus: i % 2 === 0 ? 'Approved' : 'Pending',
      
      videoReceiveStatus: i % 2 === 0 ? 'Received' : 'Pending',
      checkedBy: `Inspector ${i % 5}`,
      checkStatus: i % 2 === 0 ? 'Passed' : 'Pending',
      
      deliveryStatus: i % 2 === 0 ? 'Posted' : 'Pending',
      linkOfPost: `https://social.media/post/${i}`,
      sharedInClientGroup: i % 2 === 0 ? 'Yes' : 'No',
      postedPlatform: platforms[i % platforms.length],
      postedBy: `Manager ${i % 5}`,
      
      postStatus: i % 2 === 0 ? 'Live' : 'Pending',
      currentViews: Math.floor(Math.random() * 1000000),
      likes: Math.floor(Math.random() * 50000),
      comments: Math.floor(Math.random() * 5000),
      shares: Math.floor(Math.random() * 2000),
      db: `DB-RECORD-${i}`,
      completedBy: coordinators[i % coordinators.length],
    });
  }
  return data;
};
