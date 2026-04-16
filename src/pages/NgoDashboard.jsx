import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { OpportunityCard } from '../components/specific/OpportunityCard';
import { Button } from '../components/shared/Button';
import { Plus } from 'lucide-react';

export const NgoDashboard = () => {
  const { currentUser, opportunities, deleteOpportunity } = useAppContext();
  const navigate = useNavigate();

  // Find opportunities posted by this NGO
  const myOpps = opportunities.filter(opp => opp.ngoId === currentUser?.id);

  const handleEdit = (id) => {
    navigate(`/edit-opportunity/${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this opportunity?")) {
      deleteOpportunity(id);
    }
  };

  if (!currentUser) return <div>Please log in</div>;

  return (
    <div className="container py-4 dashboard ngo-dashboard">
      <div className="dashboard-header flex justify-between items-center mb-4">
        <div>
          <h1 className="mb-1">Welcome, {currentUser.name}</h1>
          <p className="text-muted">Manage your opportunities and applicants</p>
        </div>
        <Button variant="primary" className="flex items-center gap-1" onClick={() => navigate('/post-opportunity')}>
          <Plus size={18} /> Post Opportunity
        </Button>
      </div>

      <main className="main-content">
        <section className="mb-5">
          <h2 className="section-title mb-3">Your Active Listings</h2>
          <div className="grid-3">
            {myOpps.map(opp => (
              <OpportunityCard 
                key={opp.id} 
                opp={opp} 
                onEdit={handleEdit} 
                onDelete={handleDelete} 
                onApply={false} 
              />
            ))}
          </div>
        </section>

        <section className="recent-activity card">
          <h3 className="mb-3">Recent Activity</h3>
          <ul className="activity-list">
            <li className="flex justify-between p-2 border-b">
              <span>Alex Doe applied for "Website Redesign"</span>
              <span className="text-muted">2 hours ago</span>
            </li>
            <li className="flex justify-between p-2">
              <span>Jane Smith applied for "Park Cleanup"</span>
              <span className="text-muted">1 day ago</span>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
};
