
import React, { createContext, useContext, useState } from 'react';

const PatientFilterContext = createContext();

export const usePatientFilter = () => {
  const context = useContext(PatientFilterContext);
  if (!context) {
    throw new Error('usePatientFilter must be used within a PatientFilterProvider');
  }
  return context;
};

export const PatientFilterProvider = ({ children }) => {
  // Legacy support
  const [filter, setFilterState] = useState({ type: 'all', metadata: null });

  // New multi-layer state
  const [activeCard, setActiveCard] = useState(null);
  const [activeFilters, setActiveFilters] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [advancedFilters, setAdvancedFilters] = useState({});

  // Legacy setFilter (maps to activeCard for backward compatibility)
  const setFilter = (type, metadata = null) => {
    setFilterState({ type, metadata });
    setActiveCard(type === 'all' ? null : type);
  };

  const clearFilter = () => {
    setFilterState({ type: 'all', metadata: null });
    setActiveCard(null);
    setSearchQuery('');
    setAdvancedFilters({});
    setActiveFilters([]);
  };

  const addFilter = (newFilter) => {
    setActiveFilters(prev => {
      const exists = prev.find(f => f.key === newFilter.key);
      if (exists) return prev.map(f => f.key === newFilter.key ? newFilter : f);
      return [...prev, newFilter];
    });
  };

  const removeFilter = (key) => {
    setActiveFilters(prev => prev.filter(f => f.key !== key));
  };

  const clearFilters = () => {
    setActiveFilters([]);
    setActiveCard(null);
    setSearchQuery('');
    setAdvancedFilters({});
    setFilterState({ type: 'all', metadata: null });
  };

  const getActiveFilter = () => filter;

  return (
    <PatientFilterContext.Provider value={{ 
      filter, setFilter, clearFilter, getActiveFilter,
      activeCard, setActiveCard,
      activeFilters, setActiveFilters, addFilter, removeFilter, clearFilters,
      searchQuery, setSearchQuery,
      advancedFilters, setAdvancedFilters
    }}>
      {children}
    </PatientFilterContext.Provider>
  );
};
