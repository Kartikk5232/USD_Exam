import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/shared/Button';
import { TextArea, Input } from '../components/shared/Input';
import { ArrowLeft } from 'lucide-react';

export const PostOpportunityPage = () => {
  const navigate = useNavigate();
  const { currentUser, addOpportunity } = useAppContext();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    skillsRequired: '',
    date: '',
    description: ''
  });

  if (!currentUser || currentUser.role !== 'ngo') {
    return <div className="container py-5 text-center">Please log in as an NGO to post opportunities.</div>;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    addOpportunity({
      ngoId: currentUser.id,
      ngoName: currentUser.name,
      title: formData.title,
      description: formData.description,
      skillsRequired: formData.skillsRequired.split(',').map(s => s.trim()).filter(Boolean),
      location: formData.location,
      date: formData.date,
      status: 'open'
    });

    setTimeout(() => {
      navigate('/dashboard/ngo');
    }, 2000);
  };

  return (
    <div className="container py-4 max-w-lg mx-auto">
      <Button variant="outline" className="mb-4" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back
      </Button>
      
      <div className="card glass-panel p-5">
        <h2 className="mb-4">Post a New Opportunity</h2>

        {submitted ? (
          <div className="text-center py-5 animate-fade-in-up">
            <h3 className="text-success mb-2">Opportunity Posted!</h3>
            <p className="text-muted">Redirecting to your dashboard...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="animate-fade-in-up">
            <Input 
              label="Opportunity Title" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              required 
              placeholder="e.g., Website Redesign"
              className="mb-3"
            />
            
            <Input 
              label="Location" 
              name="location"
              value={formData.location}
              onChange={handleChange}
              required 
              placeholder="e.g., Remote or New York, NY"
              className="mb-3"
            />

            <Input 
              label="Skills Required (comma separated)" 
              name="skillsRequired"
              value={formData.skillsRequired}
              onChange={handleChange}
              required 
              placeholder="e.g., Web Development, React, CSS"
              className="mb-3"
            />
            
            <Input 
              label="Date / Duration" 
              name="date"
              value={formData.date}
              onChange={handleChange}
              required 
              placeholder="e.g., Flexible or Nov 15, 2026"
              className="mb-3"
            />
            
            <TextArea 
              label="Job Description" 
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={5} 
              required 
              placeholder="Describe what the volunteer will be doing..."
              className="mb-4"
            />
            
            <Button type="submit" variant="primary" className="w-full text-lg">
              Publish Opportunity
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};
