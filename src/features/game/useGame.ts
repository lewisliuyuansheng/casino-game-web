import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import type { Game } from './typeGames';

export const useGame = () => {
  const { id } = useParams<{ id: string }>();
  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGame = async () => {
      try {
        // Using JSONPlaceholder post as a proxy for game
        const response = await fetch(`/api/games/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('authToken') || ''}`,
          },
        });
        if (!response.ok) {
          throw new Error('Failed to fetch game');
        }
        const data = await response.json();
        // Transform post into game-like data
        const transformedGame: Game = {
          id: data.id,
          name: data.name,
          description: data.description,
          url: data.url,
          minBet: data.minBet || 1,
          maxBet: data.maxBet || 10,
          winningMultiplier: data.winningMultiplier || 2,
          chanceOfWinning: data.chanceOfWinning || 0.5,
        };
        setGame(transformedGame);
      } catch (err) {
        setError((err as Error).message || 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchGame();
  }, [id]);

  return { game, loading, error };
};
