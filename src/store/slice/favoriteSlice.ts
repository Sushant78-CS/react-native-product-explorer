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
        toggleFavorite: (state, action: PayloadAction<Product>) => {
            const productId = action.payload.id;
            const isFavorite = state.items.some(
                item => item.id === productId,
            );

            if (isFavorite) {
                state.items = state.items.filter(
                    item => item.id !== productId,
                );
            } else {
                state.items.push(action.payload);
            }
        },
        hydrateFavorites: (state, action: PayloadAction<Product[]>) => {
            state.items = action.payload;
        }
    }
});

export const { toggleFavorite, hydrateFavorites } =
    favoriteSlice.actions;

export default favoriteSlice.reducer;
