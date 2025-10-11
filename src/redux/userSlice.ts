import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface UserState {
  balance: number;
  playedGames: number[];
}

const initialState: UserState = {
  balance: Number(localStorage.getItem('userBalance')) || 0,
  playedGames: JSON.parse(localStorage.getItem('playedGames') || '[]'),
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setBalance(state, action: PayloadAction<number>) {
      state.balance = action.payload;
      localStorage.setItem('userBalance', action.payload.toString());
    },
    placeBet(state, action: PayloadAction<number>) {
      state.balance -= action.payload;
      localStorage.setItem('userBalance', state.balance.toString());
    },
    addPlayedGame(state, action: PayloadAction<number>) {
      if (!state.playedGames.includes(action.payload)) {
        state.playedGames.push(action.payload);
        localStorage.setItem('playedGames', JSON.stringify(state.playedGames));
      }
    },
  },
});

export const { setBalance, placeBet, addPlayedGame } = userSlice.actions;
export default userSlice.reducer;
