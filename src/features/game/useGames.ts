import { useState, useEffect, useCallback } from 'react';
import type { Game, UseGamesParams } from './typeGames';

export function useGames({
  page = 0,
  size = 8,
  sortBy = 'name',
  direction = 'desc',
  filter = '',
}: UseGamesParams = {}) {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [params, setParams] = useState<UseGamesParams>({
    page,
    size,
    sortBy,
    direction,
    filter,
  });

  // Allow search/filter to be triggered from outside
  const search = useCallback((newFilter: string) => {
    setParams((prev) => ({
      ...prev,
      filter: newFilter,
      page: 0, // Reset to first page on new search
    }));
  }, []);

  // Allow page change from outside
  useEffect(() => {
    setParams((prev) => ({
      ...prev,
      page,
      size,
      sortBy,
      direction,
      filter,
    }));
    // eslint-disable-next-line
  }, [page, size, sortBy, direction, filter]);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const urlParams = new URLSearchParams({
      page: String(params.page ?? 0),
      size: String(params.size ?? 8),
      sortBy: params.sortBy ?? 'name',
      direction: params.direction ?? 'desc',
      filter: encodeURIComponent(params.filter ?? ''),
    });

    fetch(`/api/games/page?${urlParams.toString()}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('authToken') || ''}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch games');
        return res.json();
      })
      .then((data) => {
        setGames(data.data.content);
        setTotalPages(data.data.totalPages);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [params]);

  return { games, loading, error, totalPages, search };
}
