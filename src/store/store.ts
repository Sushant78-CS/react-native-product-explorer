import { configureStore } from '@reduxjs/toolkit';
import favoriteReducer from './slice/favoriteSlice';
import productReducer from './slice/prooductSlice';

export const store = configureStore({
  reducer: {
    product: productReducer,
    favorite: favoriteReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
