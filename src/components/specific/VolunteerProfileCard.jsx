import React from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../shared/Badge';
import { MapPin, Edit3 } from 'lucide-react';

export const VolunteerProfileCard = ({ user }) => {
  return (
    <div className="card profile-card flex flex-col items-center text-center p-4">
      <img src={user.avatar} alt={user.name} className="profile-avatar mb-3 avatar-xl" />
      <h2>{user.name}</h2>
      <p className="text-muted mb-2"><MapPin size={14} className="inline mr-1" />{user.location}</p>
      <p className="bio mb-3">{user.bio}</p>
      <Link to="/profile" className="text-primary text-sm font-medium flex items-center gap-1 mb-2 hover:underline">
        <Edit3 size={14} /> Edit Profile
      </Link>
      <div className="skills-container mt-3 justify-center">
        {user.skills.map(skill => (
          <Badge key={skill} color="secondary">{skill}</Badge>
        ))}
      </div>
    </div>
  );
};
