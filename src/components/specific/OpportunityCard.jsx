import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../shared/Badge';
import { MapPin, Calendar, Briefcase } from 'lucide-react';
import { Button } from '../shared/Button';

export const OpportunityCard = ({ opp, onApply, onEdit, onDelete }) => {
  const navigate = useNavigate();

  const handleApply = () => {
    if (onApply) {
      onApply(opp.id);
    } else {
      navigate(`/apply/${opp.id}`);
    }
  };

  return (
    <div className="card opp-card">
      <div className="card-header">
        <h3>{opp.title}</h3>
        <span className="ngo-name">{opp.ngoName}</span>
      </div>
      <p className="card-desc text-muted">{opp.description}</p>
      
      <div className="meta-info">
        <div className="meta-item"><MapPin size={16}/> <span>{opp.location}</span></div>
        <div className="meta-item"><Calendar size={16}/> <span>{opp.date}</span></div>
      </div>
      
      <div className="skills-container mt-2">
        {opp.skillsRequired.map(skill => (
          <Badge key={skill} color="primary">{skill}</Badge>
        ))}
      </div>
      
      <div className="card-actions mt-3 flex gap-2">
        {onApply !== false && !onEdit && !onDelete && (
          <Button variant="primary" onClick={handleApply}>Apply Now</Button>
        )}
        {onEdit && (
          <Button variant="secondary" onClick={() => onEdit(opp.id)}>Edit</Button>
        )}
        {onDelete && (
           <Button variant="outline" className="text-danger border-danger" onClick={() => onDelete(opp.id)}>Delete</Button>
        )}
      </div>
    </div>
  );
};
