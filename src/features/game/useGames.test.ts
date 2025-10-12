import { renderHook, act } from '@testing-library/react';
import { useGames } from './useGames';

describe('useGames', () => {
  const mockGames = [
    {
      id: 1,
      name: 'Game 1',
      description: '',
      url: '',
      minBet: 1,
      maxBet: 10,
      winningMultiplier: 2,
      chanceOfWinning: 0.5,
    },
    {
      id: 2,
      name: 'Game 2',
      description: '',
      url: '',
      minBet: 2,
      maxBet: 20,
      winningMultiplier: 3,
      chanceOfWinning: 0.3,
    },
  ];
  const mockResponse = {
    data: {
      content: mockGames,
      totalPages: 2,
      totalElements: 2,
      size: 8,
      number: 0,
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    // @ts-ignore
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    });
    localStorage.setItem('authToken', 'test-token');
  });

  it('should fetch games and set state', async () => {
    const { result } = renderHook(() => useGames());
    // Wait for useEffect to finish
    await act(async () => {});

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/games/page'),
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer test-token',
        }),
      })
    );
    expect(result.current.games).toEqual(mockGames);
    expect(result.current.totalPages).toBe(2);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('should handle fetch error', async () => {
    // @ts-ignore
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({}),
    });

    const { result } = renderHook(() => useGames());
    await act(async () => {});

    expect(result.current.error).toBe('Failed to fetch games');
    expect(result.current.games).toEqual([]);
    expect(result.current.loading).toBe(false);
  });

  it('should update games when search is called', async () => {
    const { result } = renderHook(() => useGames());
    await act(async () => {});

    // Change filter
    await act(async () => {
      result.current.search('new');
    });

    expect(global.fetch).toHaveBeenCalledTimes(3);
    expect(result.current.games).toEqual(mockGames);
  });
});
