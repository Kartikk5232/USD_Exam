import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/shared/Button';
import { Input, TextArea } from '../components/shared/Input';

export const Profile = () => {
  const { currentUser, updateProfile } = useAppContext();
  
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    avatar: '',
    skills: '',
    bioOrDesc: ''
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: currentUser.name || '',
        location: currentUser.location || '',
        avatar: currentUser.avatar || '',
        skills: currentUser.skills ? currentUser.skills.join(', ') : '',
        bioOrDesc: currentUser.role === 'volunteer' ? currentUser.bio : currentUser.description || ''
      });
    }
  }, [currentUser]);

  if (!currentUser) return <div className="container py-5 text-center">Please login to view profile.</div>

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedData = {
      name: formData.name,
      location: formData.location,
      avatar: formData.avatar
    };

    if (currentUser.role === 'volunteer') {
      updatedData.skills = formData.skills.split(',').map(s => s.trim()).filter(Boolean);
      updatedData.bio = formData.bioOrDesc;
    } else {
      updatedData.description = formData.bioOrDesc;
    }

    updateProfile(updatedData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="container py-4 profile-page max-w-lg mx-auto">
      <div className="card glass-panel profile-settings">
        <div className="text-center mb-4">
           <img src={currentUser.avatar} alt="Profile" className="avatar-xl mx-auto mb-2" />
           <h2>{currentUser.name}</h2>
           <p className="text-muted">{currentUser.role === 'volunteer' ? 'Volunteer' : 'NGO'}</p>
        </div>
        
        <form className="settings-form" onSubmit={handleSubmit}>
          {saved && (
            <div className="mb-3 p-2 bg-green-100 text-green-700 rounded text-center" style={{ backgroundColor: 'hsla(150, 80%, 40%, 0.1)', color: 'var(--success)' }}>
              Profile updated successfully!
            </div>
          )}

          <Input 
            label="Avatar URL" 
            name="avatar"
            value={formData.avatar}
            onChange={handleChange} 
            className="mb-3" 
          />
          <Input 
            label="Full Name" 
            name="name"
            value={formData.name}
            onChange={handleChange} 
            className="mb-3" 
          />
          <Input 
            label="Location" 
            name="location"
            value={formData.location}
            onChange={handleChange} 
            className="mb-3" 
          />
          
          {currentUser.role === 'volunteer' && (
             <Input 
               label="Skills (comma separated)" 
               name="skills"
               value={formData.skills}
               onChange={handleChange} 
               className="mb-3" 
             />
          )}
          
          <TextArea 
             label={currentUser.role === 'volunteer' ? 'Bio' : 'Description'}
             name="bioOrDesc"
             rows={4} 
             value={formData.bioOrDesc}
             onChange={handleChange} 
             className="mb-4"
          />
          <Button type="submit" variant="primary" className="w-full">Save Changes</Button>
        </form>
      </div>
    </div>
  );
};
