import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { OpportunityCard } from '../components/specific/OpportunityCard';
import { Input } from '../components/shared/Input';
import { Search } from 'lucide-react';

export const Opportunities = () => {
  const { opportunities } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredOpps = opportunities.filter(opp => 
    opp.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    opp.skillsRequired.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="container py-4 page-opportunities">
      <div className="page-header text-center mb-5">
        <h1 className="mb-2">Find Opportunities</h1>
        <p className="text-muted">Discover roles that match your skills and passion</p>
      </div>
      
      <div className="search-bar-container mb-4 max-w-lg mx-auto flex items-center gap-2">
        <div className="search-input w-full relative">
          <Search className="search-icon absolute top-3 left-3 text-muted" size={18} />
          <Input 
            placeholder="Search by title or skill..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-5"
          />
        </div>
      </div>

      <div className="grid-3 mb-5">
        {filteredOpps.length > 0 ? filteredOpps.map(opp => (
          <OpportunityCard key={opp.id} opp={opp} />
        )) : (
          <p className="text-center col-span-3 text-muted py-5">No opportunities found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};
