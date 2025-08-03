import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type Theme = 'theme1' | 'theme2' | 'theme3';

const getInitialTheme = (): Theme => {
  return (localStorage.getItem('app-theme') as Theme) || 'theme1';
};

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    currentTheme: getInitialTheme(),
  },
  reducers: {
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.currentTheme = action.payload;
      localStorage.setItem('app-theme', action.payload);
    },
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice.reducer;
