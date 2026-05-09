import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import Login from './pages/Login';
import Settings from './pages/Settings';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import OrderReceive from './pages/OrderToPayment/Order Received/OrderReceive';
import AssignMember from './pages/OrderToPayment/Assign/AssignMember';
import ReConfirmation from './pages/OrderToPayment/Re-Confirmation/Re-Confirmation';
import PhotographerAllotment from './pages/OrderToPayment/Photographer Allotment/PhotographerAllotment';
import PhotographerSearch from './pages/OrderToPayment/Photographer Search/PhotographerSearch';
import FinalPhotographer from './pages/OrderToPayment/Final Photographer/FinalPhotographer';
import Briefing from './pages/OrderToPayment/Photographer Briefing/Briefing';
import Maketoken from './pages/OrderToPayment/Make Token/Maketoken';
import StoryBriefing from './pages/OrderToPayment/Story Briefing/StoryBriefing';
import Moodboard from './pages/OrderToPayment/Moodboard Creation/Moodboard';
import ClientBriefing from './pages/OrderToPayment/ClientBriefing Before Shoot/ClientBriefing';
import PhotographerBriefing from './pages/OrderToPayment/PhotographerBriefing Before Shoot/PhotographerBriefing';
import MoodboardDelivery from './pages/OrderToPayment/MoodboardDelivery to Client/MoodboardDelivery';
import { initializeStorage } from './utils/storageManager';
import { initializePMSStorage } from './pages/PMS/pmsStorage';
import {
  SalesTeam,
  ReportingCheck,
  DuringShootFeedback,
  AfterShootConfirmation,
  DataCollection,
  DataQualityCheck,
  Reshoot,
  Editing,
  EditingQC,
  ReEdit,
  ReEditQC,
  WatermarkDelivery,
  PaymentCollection,
  FinalDelivery
} from './pages/PMS';

import { initializeInfluencerStorage } from './pages/Political/utils/influencerStorage';
import {
  JobCards,
  InfluencerDetails,
  ScriptWriting,
  ScriptApproval,
  SendScript,
  Shooting,
  VoiceOver,
  Editing as InfluencerEditing,
  EditingQC as InfluencerEditingQC,
  ReEdit as InfluencerReEdit,
  ReQC as InfluencerReQC,
  InfluencerVideoCheck,
  DeliveryPosting,
  DocumentOfPost
} from './pages/Political';



function App() {
  useEffect(() => {
    initializeStorage();
    initializePMSStorage();
    initializeInfluencerStorage();
  }, []);


  return (
    <div className="gradient-bg min-h-screen">
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="settings" element={<Settings />} />
            <Route path="order-received" element={<OrderReceive />} />
            <Route path="assign-member" element={<AssignMember />} />
            <Route path="re-confirmation" element={<ReConfirmation />} />
            <Route path="photographer-allotment" element={<PhotographerAllotment />} />
            <Route path="photographer-search" element={<PhotographerSearch />} />
            <Route path="final-photographer" element={<FinalPhotographer />} />
            <Route path="photographer-briefing" element={<Briefing />} />
            <Route path="make-token" element={<Maketoken />} />
            <Route path="story-briefing" element={<StoryBriefing />} />
            <Route path="moodboard-creation" element={<Moodboard />} />
            <Route path="client-briefing-before-shoot" element={<ClientBriefing />} />
            <Route path="photographer-briefing-before-shoot" element={<PhotographerBriefing />} />
            <Route path="moodboard-delivery-to-client" element={<MoodboardDelivery />} />

            {/* PMS Routes */}
            <Route path="pms/sales-team" element={<SalesTeam />} />
            <Route path="pms/reporting-check" element={<ReportingCheck />} />
            <Route path="pms/during-shoot" element={<DuringShootFeedback />} />
            <Route path="pms/after-shoot" element={<AfterShootConfirmation />} />
            <Route path="pms/data-collection" element={<DataCollection />} />
            <Route path="pms/data-quality" element={<DataQualityCheck />} />
            <Route path="pms/reshoot" element={<Reshoot />} />
            <Route path="pms/editing" element={<Editing />} />
            <Route path="pms/editing-qc" element={<EditingQC />} />
            <Route path="pms/re-edit" element={<ReEdit />} />
            <Route path="pms/re-edit-qc" element={<ReEditQC />} />
            <Route path="pms/watermark" element={<WatermarkDelivery />} />
            <Route path="pms/payment" element={<PaymentCollection />} />
            <Route path="pms/delivery" element={<FinalDelivery />} />

            {/* Political Routes */}
            <Route path="political/job-cards" element={<JobCards />} />
            <Route path="political/details" element={<InfluencerDetails />} />
            <Route path="political/script-writing" element={<ScriptWriting />} />
            <Route path="political/script-approval" element={<ScriptApproval />} />
            <Route path="political/send-script" element={<SendScript />} />
            <Route path="political/shooting" element={<Shooting />} />
            <Route path="political/voiceover" element={<VoiceOver />} />
            <Route path="political/editing" element={<InfluencerEditing />} />
            <Route path="political/editing-qc" element={<InfluencerEditingQC />} />
            <Route path="political/re-edit" element={<InfluencerReEdit />} />
            <Route path="political/re-edit-qc" element={<InfluencerReQC />} />
            <Route path="political/video-check" element={<InfluencerVideoCheck />} />
            <Route path="political/delivery-posting" element={<DeliveryPosting />} />
            <Route path="political/document-post" element={<DocumentOfPost />} />
          </Route>


          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;