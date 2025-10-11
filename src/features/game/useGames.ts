import { useState, useEffect } from 'react';
import type { Game } from './typeGames';

export const useGames = (searchTerm: string = '') => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/games',{
          headers: {
            Authorization: `Bearer ${localStorage.getItem('authToken') || ''}`,
          },
        });
        if (!response.ok) {
          throw new Error('Failed to fetch games');
        }
        const data = await response.json();
        setGames(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  const search = async (term: string) => {
    if (term.trim() === '') {
      const response = await fetch('/api/games',{
        headers: {
          Authorization: `Bearer ${localStorage.getItem('authToken') || ''}`,
        },
      });
      if (!response.ok) {
        throw new Error('Failed to fetch games');
      }
      const data = await response.json();
      setGames(data || []);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`/api/games/search?q=${encodeURIComponent(term)}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('authToken') || ''}`,
        },
      });
      if (!response.ok) {
        throw new Error('Search failed');
      }
      const data = await response.json();
      setGames(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      console.error('Search error:', err);
      // Optionally show notification here
    } finally {
      setLoading(false);
    }
  };

  // Trigger search if searchTerm changes and is not empty
  useEffect(() => {
    if (searchTerm.trim()) {
      search(searchTerm);
    }
  }, [searchTerm]);

  return { games, loading, error, search };
};