import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/shared/Button';
import { TextArea, Input } from '../components/shared/Input';
import { ArrowLeft } from 'lucide-react';

export const EditOpportunityPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, opportunities, updateOpportunity } = useAppContext();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    skillsRequired: '',
    date: '',
    description: ''
  });

  const oppToEdit = opportunities.find(o => o.id === id);

  useEffect(() => {
    if (oppToEdit) {
        setFormData({
            title: oppToEdit.title || '',
            location: oppToEdit.location || '',
            skillsRequired: oppToEdit.skillsRequired ? oppToEdit.skillsRequired.join(', ') : '',
            date: oppToEdit.date || '',
            description: oppToEdit.description || ''
        });
    }
  }, [oppToEdit]);

  if (!currentUser || currentUser.role !== 'ngo') {
    return <div className="container py-5 text-center">Please log in as an NGO to edit opportunities.</div>;
  }

  if (!oppToEdit) {
    return <div className="container py-5 text-center">Opportunity not found.</div>;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    updateOpportunity(id, {
      title: formData.title,
      description: formData.description,
      skillsRequired: formData.skillsRequired.split(',').map(s => s.trim()).filter(Boolean),
      location: formData.location,
      date: formData.date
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
        <h2 className="mb-4">Edit Opportunity</h2>

        {submitted ? (
          <div className="text-center py-5 animate-fade-in-up">
            <h3 className="text-success mb-2">Opportunity Updated!</h3>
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
              className="mb-3"
            />
            
            <Input 
              label="Location" 
              name="location"
              value={formData.location}
              onChange={handleChange}
              required 
              className="mb-3"
            />

            <Input 
              label="Skills Required (comma separated)" 
              name="skillsRequired"
              value={formData.skillsRequired}
              onChange={handleChange}
              required 
              className="mb-3"
            />
            
            <Input 
              label="Date / Duration" 
              name="date"
              value={formData.date}
              onChange={handleChange}
              required 
              className="mb-3"
            />
            
            <TextArea 
              label="Job Description" 
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={5} 
              required 
              className="mb-4"
            />
            
            <Button type="submit" variant="primary" className="w-full text-lg">
              Save Changes
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};
