import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/shared/Button';
import { TextArea, Input } from '../components/shared/Input';
import { Badge } from '../components/shared/Badge';
import { MapPin, Calendar, ArrowLeft } from 'lucide-react';

export const ApplyPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, opportunities } = useAppContext();
  const [submitted, setSubmitted] = useState(false);

  const opp = opportunities.find(o => o.id === id);

  if (!opp) return <div className="container py-5 text-center">Opportunity not found.</div>;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would send an API request to submit the application
    setTimeout(() => {
      navigate('/dashboard/volunteer');
    }, 2000);
  };

  return (
    <div className="container py-4 max-w-lg mx-auto">
      <Button variant="outline" className="mb-4" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back
      </Button>
      
      <div className="card glass-panel p-5">
        <h2 className="mb-2">Application for {opp.title}</h2>
        <p className="text-muted mb-4">{opp.ngoName}</p>
        
        <div className="meta-info mb-4 bg-gray-50 p-3 rounded-md border border-gray-100">
          <div className="meta-item"><MapPin size={16}/> <span>{opp.location}</span></div>
          <div className="meta-item"><Calendar size={16}/> <span>{opp.date}</span></div>
          <div className="skills-container mt-2">
            {opp.skillsRequired.map(skill => (
              <Badge key={skill} color="primary">{skill}</Badge>
            ))}
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-5 animate-fade-in-up">
            <h3 className="text-success mb-2">Application Submitted!</h3>
            <p className="text-muted">Redirecting to your dashboard...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="animate-fade-in-up">
            <div className="mb-4">
              <p className="mb-2 font-medium">Applying as: <strong>{currentUser ? currentUser.name : 'Guest'}</strong></p>
              {!currentUser && <p className="text-sm text-warning mb-3">Please log in to submit your application securely.</p>}
            </div>
            
            <Input 
              label="Contact Email" 
              type="email" 
              required 
              placeholder="you@example.com"
              className="mb-3"
            />
            
            <TextArea 
              label="Why are you a good fit for this role?" 
              rows={5} 
              required 
              placeholder="Tell the NGO about your relevant experience..."
              className="mb-4"
            />
            
            <Button variant="primary" className="w-full text-lg" disabled={!currentUser && false}>
              Submit Application
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};
