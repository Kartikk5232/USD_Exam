import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Landing } from './pages/Landing';
import { LoginSignup } from './pages/LoginSignup';
import { VolunteerDashboard } from './pages/VolunteerDashboard';
import { NgoDashboard } from './pages/NgoDashboard';
import { Opportunities } from './pages/Opportunities';
import { Profile } from './pages/Profile';
import { Chat } from './pages/Chat';
import { ApplyPage } from './pages/ApplyPage';
import { PostOpportunityPage } from './pages/PostOpportunityPage';
import { EditOpportunityPage } from './pages/EditOpportunityPage';
import './App.css';

function App() {
  return (
    <div className="app-wrapper flex flex-col min-h-screen">
      <Navbar />
      <div className="main-content-area flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<LoginSignup />} />
          <Route path="/dashboard/volunteer" element={<VolunteerDashboard />} />
          <Route path="/dashboard/ngo" element={<NgoDashboard />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/apply/:id" element={<ApplyPage />} />
          <Route path="/post-opportunity" element={<PostOpportunityPage />} />
          <Route path="/edit-opportunity/:id" element={<EditOpportunityPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
