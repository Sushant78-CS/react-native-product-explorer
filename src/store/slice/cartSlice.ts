import {
    createSlice,
    PayloadAction,
} from '@reduxjs/toolkit';

import { Product }
    from '../../types/product';

interface CartItem {
    product: Product;
    quantity: number;
}

interface CartState {
    items: CartItem[];
}

const initialState: CartState = {
    items: [],
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,

    reducers: {
        addToCart: (state, action: PayloadAction<Product>) => {
            const existingItem = state.items.find(
                item => item.product.id === action.payload.id,
            );

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({
                    product: action.payload,
                    quantity: 1,
                });
            }
        },

        removeFromCart: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter(
                item => item.product.id !== action.payload,
            );
        },

        increaseQuantity: (state, action: PayloadAction<number>) => {
            const item = state.items.find(
                item => item.product.id === action.payload,
            );

            if (item) {
                item.quantity += 1;
            }
        },

        decreaseQuantity: (state, action: PayloadAction<number>) => {
            const item = state.items.find(
                item => item.product.id === action.payload,
            );

            if (item) {
                if (item.quantity > 1) {
                    item.quantity -= 1;
                } else {
                    state.items = state.items.filter(
                        cartItem => cartItem.product.id !== action.payload,
                    );
                }
            }
        },

        clearCart: state => {
            state.items = [];
        },

        hydrateCart: (state, action: PayloadAction<CartItem[]>) => {
            state.items = action.payload;
        }
    },
});

export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    hydrateCart,
} = cartSlice.actions;

export default cartSlice.reducer;