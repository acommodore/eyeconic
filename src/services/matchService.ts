import { Match } from '@/types/match';

export const matchService = {
  getLiveMatches: async (): Promise<Match[]> => {
    if (typeof window === 'undefined') {
      const { getProvider } = require('@/services/providers');
      return getProvider().getLiveMatches();
    }
    try {
      const res = await fetch('/api/matches?status=live');
      const data = await res.json();
      return data.matches || [];
    } catch (err) {
      console.error("Error loading live matches:", err);
      return [];
    }
  },

  getMatchById: async (id: number): Promise<Match | undefined> => {
    if (typeof window === 'undefined') {
      const { getProvider } = require('@/services/providers');
      return getProvider().getMatchById(id);
    }
    try {
      const res = await fetch(`/api/matches/${id}`);
      if (!res.ok) return undefined;
      const data = await res.json();
      return data.match;
    } catch (err) {
      console.error(`Error loading match ${id}:`, err);
      return undefined;
    }
  },

  getUpcomingMatches: async (): Promise<Match[]> => {
    if (typeof window === 'undefined') {
      const { getProvider } = require('@/services/providers');
      return getProvider().getUpcomingMatches();
    }
    try {
      const res = await fetch('/api/matches?status=upcoming');
      const data = await res.json();
      return data.matches || [];
    } catch (err) {
      console.error("Error loading upcoming matches:", err);
      return [];
    }
  },

  getFinishedMatches: async (): Promise<Match[]> => {
    if (typeof window === 'undefined') {
      const { getProvider } = require('@/services/providers');
      return getProvider().getFinishedMatches();
    }
    try {
      const res = await fetch('/api/matches?status=finished');
      const data = await res.json();
      return data.matches || [];
    } catch (err) {
      console.error("Error loading finished matches:", err);
      return [];
    }
  }
};

