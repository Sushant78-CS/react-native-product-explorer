import { Product } from '../../types/product';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FavoriteState {
  items: Product[];
}

const initialState: FavoriteState = {
  items: [],
};

export const favoriteSlice = createSlice({
  name: 'favorite',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<Product>) => {
      const isProductExist = state.items.find(
        item => item.id === action.payload.id,
      );
      if (!isProductExist) {
        state.items.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<number>) => {
      const isProductExist = state.items.find(
        item => item.id === action.payload,
      );
      if (isProductExist) {
        state.items = state.items.filter(item => item.id !== action.payload);
      }
    },
    clearFavorite: state => {
      state.items = [];
    },
  },
});

export const { addFavorite, removeFavorite, clearFavorite } =
  favoriteSlice.actions;

export default favoriteSlice.reducer;
