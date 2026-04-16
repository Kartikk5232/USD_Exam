import React from 'react';
import { useAppContext } from '../context/AppContext';
import { VolunteerProfileCard } from '../components/specific/VolunteerProfileCard';
import { OpportunityCard } from '../components/specific/OpportunityCard';

export const VolunteerDashboard = () => {
  const { currentUser, opportunities } = useAppContext();

  // Find opportunities the user applied for
  const appliedOpps = opportunities.filter(opp => currentUser?.applications?.includes(opp.id));
  
  // Find recommended opportunities (just a dummy filter for demo)
  const recommendedOpps = opportunities.filter(opp => !currentUser?.applications?.includes(opp.id)).slice(0, 2);

  if (!currentUser) return <div>Please log in</div>;

  return (
    <div className="container py-4 dashboard volunteer-dashboard grid-layout-sidebar">
      <aside className="sidebar">
        <VolunteerProfileCard user={currentUser} />
      </aside>
      <main className="main-content">
        <section className="mb-5">
          <h2 className="section-title mb-3">Recommended for You</h2>
          <div className="grid-2">
            {recommendedOpps.map(opp => (
              <OpportunityCard key={opp.id} opp={opp} />
            ))}
          </div>
        </section>
        
        <section>
          <h2 className="section-title mb-3">Your Applications</h2>
          <div className="grid-2">
            {appliedOpps.length > 0 ? appliedOpps.map(opp => (
              <OpportunityCard key={opp.id} opp={opp} />
            )) : <p className="text-muted">You haven't applied to any opportunities yet.</p>}
          </div>
        </section>
      </main>
    </div>
  );
};
