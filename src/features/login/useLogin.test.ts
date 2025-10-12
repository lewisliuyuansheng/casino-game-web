/* eslint-disable @typescript-eslint/no-explicit-any */
import { renderHook, act } from '@testing-library/react';
import { useLogin } from './useLogin';

// Mock react-router-dom hooks
jest.mock('react-router-dom', () => ({
  useNavigate: () => jest.fn(),
  useLocation: () => ({ state: undefined }),
}));

// Mock showSuccessToast
jest.mock('../../types/toast', () => ({
  showSuccessToast: jest.fn(),
}));

describe('useLogin', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  it('should initialize with default state', () => {
    const { result } = renderHook(() => useLogin());
    expect(result.current.formData).toEqual({ username: '', password: '' });
    expect(result.current.loading).toBe(false);
    expect(result.current.error === null || result.current.error === '').toBe(true);
    expect(result.current.success).toBe(false);
  });

  it('should update formData on handleChange', () => {
    const { result } = renderHook(() => useLogin());
    act(() => {
      result.current.handleChange({
        target: { name: 'username', value: 'testuser' },
      } as any);
    });
    expect(result.current.formData.username).toBe('testuser');
  });

  it('should set error on failed login', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({}),
    });

    const { result } = renderHook(() => useLogin());
    await act(async () => {
      await result.current.handleSubmit({
        preventDefault: () => {},
      } as any);
    });
    expect(result.current.error).toBe('Invalid username or password');
    expect(result.current.success).toBe(false);
  });

  it('should set success and store token on successful login', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        success: true,
        data: { token: 'abc123', username: 'testuser' },
      }),
    });

    const { result } = renderHook(() => useLogin());
    await act(async () => {
      await result.current.handleSubmit({
        preventDefault: () => {},
      } as any);
    });
    expect(result.current.success).toBe(true);
    expect(localStorage.getItem('authToken')).toBe('abc123');
    expect(localStorage.getItem('username')).toBe('testuser');
  });

  it('should reset state with reset()', () => {
    const { result } = renderHook(() => useLogin());
    act(() => {
      result.current.handleChange({
        target: { name: 'username', value: 'testuser' },
      } as any);
      result.current.reset();
    });
    expect(result.current.formData).toEqual({ username: '', password: '' });
    expect(result.current.error === null || result.current.error === '').toBe(true);
    expect(result.current.success).toBe(false);
    expect(result.current.loading).toBe(false);
  });
});
