import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/shared/Button';

export const LoginSignup = () => {
  const { login } = useAppContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('volunteer');

  const handleLogin = (role) => {
    login(role);
    if (role === 'volunteer') navigate('/dashboard/volunteer');
    if (role === 'ngo') navigate('/dashboard/ngo');
  };

  return (
    <div className="auth-page flex justify-center items-center h-full">
      <div className="card auth-card text-center glass-panel">
        <h2 className="mb-3">Welcome to VolunMatch</h2>
        <p className="text-muted mb-4">Select your role to continue</p>
        
        <div className="tabs mb-4 flex justify-center gap-2">
          <Button 
            variant={activeTab === 'volunteer' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('volunteer')}
          >
            I am a Volunteer
          </Button>
          <Button 
             variant={activeTab === 'ngo' ? 'secondary' : 'outline'}
             onClick={() => setActiveTab('ngo')}
          >
            I represent an NGO
          </Button>
        </div>

        <div className="auth-form">
          <p className="text-sm text-muted mb-3">
            (Demo Mode: Clicking login will log you in automatically using mock data for {activeTab})
          </p>
          <Button 
            variant="primary" 
            className="w-full"
            onClick={() => handleLogin(activeTab)}
          >
            Login as {activeTab === 'volunteer' ? 'Volunteer' : 'NGO'}
          </Button>
        </div>
      </div>
    </div>
  );
};
