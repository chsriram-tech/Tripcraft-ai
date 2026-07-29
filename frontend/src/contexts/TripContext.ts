// src/contexts/TripContext.ts
import React, { createContext, useContext, useState, useEffect, Dispatch, SetStateAction } from 'react';
import { TripData } from '../types';

interface TripContextType {
  currentTrip: TripData | null;
  setCurrentTrip: Dispatch<SetStateAction<TripData | null>>;
  isLoading: boolean;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  error: string | null;
  setError: Dispatch<SetStateAction<string | null>>;
  savedTrips: Array<{ id: string; tripData: TripData; savedAt: string }>;
  addSavedTrip: (tripData: TripData) => void;
  removeSavedTrip: (id: string) => void;
  getSavedTrip: (id: string) => TripData | undefined;
}

const TripContext = createContext<TripContextType | undefined>(undefined);

export const useTrip = () => {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error('useTrip must be used within a TripProvider');
  }
  return context;
};

export const TripProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTrip, setCurrentTrip] = useState<TripData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [savedTrips, setSavedTrips] = useState<Array<{ id: string; tripData: TripData; savedAt: string }>>([]);

  // Load saved trips from localStorage on init
  useEffect(() => {
    try {
      const saved = localStorage.getItem('savedTrips');
      if (saved) {
        setSavedTrips(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Failed to load saved trips from localStorage', e);
    }
  }, []);

  // Save trips to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('savedTrips', JSON.stringify(savedTrips));
    } catch (e) {
      console.warn('Failed to save trips to localStorage', e);
    }
  }, [savedTrips]);

  const addSavedTrip = (tripData: TripData) => {
    const newTrip = {
      id: Math.random().toString(36).substr(2, 9),
      tripData,
      savedAt: new Date().toISOString()
    };
    setSavedTrips(prev => [...prev, newTrip]);
  };

  const removeSavedTrip = (id: string) => {
    setSavedTrips(prev => prev.filter(trip => trip.id !== id));
  };

  const getSavedTrip = (id: string) => {
    return savedTrips.find(trip => trip.id === id)?.tripData;
  };

  return (
    <TripContext.Provider value={{
      currentTrip,
      setCurrentTrip,
      isLoading,
      setIsLoading,
      error,
      setError,
      savedTrips,
      addSavedTrip,
      removeSavedTrip,
      getSavedTrip
    }}>
      {children}
    </TripContext.Provider>
  );
};