import React, { createContext, useState, useContext } from 'react';
import { users, opportunities as initialOpportunities } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // 'guest', 'volunteer', or 'ngo'
  const [currentRole, setCurrentRole] = useState('guest');
  const [currentUser, setCurrentUser] = useState(null);
  const [opportunities, setOpportunities] = useState(initialOpportunities);

  const login = (role) => {
    setCurrentRole(role);
    if (role === 'volunteer') {
      setCurrentUser(users.volunteer);
    } else if (role === 'ngo') {
      setCurrentUser(users.ngo);
    } else {
      setCurrentUser(null);
    }
  };

  const logout = () => {
    setCurrentRole('guest');
    setCurrentUser(null);
  };

  const updateProfile = (updatedData) => {
    if (currentUser) {
      setCurrentUser(prev => ({ ...prev, ...updatedData }));
    }
  };

  const addOpportunity = (opp) => {
    const newOpp = { ...opp, id: 'o' + Date.now() };
    setOpportunities(prev => [newOpp, ...prev]);
  };

  const updateOpportunity = (id, updatedOpp) => {
    setOpportunities(prev => prev.map(opp => opp.id === id ? { ...opp, ...updatedOpp } : opp));
  };

  const deleteOpportunity = (id) => {
    setOpportunities(prev => prev.filter(opp => opp.id !== id));
  };

  return (
    <AppContext.Provider value={{ 
      currentRole, currentUser, login, logout, updateProfile, 
      opportunities, addOpportunity, updateOpportunity, deleteOpportunity 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
