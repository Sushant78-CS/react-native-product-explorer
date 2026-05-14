import AsyncStorage from "@react-native-async-storage/async-storage";

const CART_KEY = "cart_items";

export const saveCartProducts = async (cartItems: any) => {
    try {
        await AsyncStorage.setItem(
            CART_KEY,
            JSON.stringify(cartItems),
        );
    } catch (error) {
        console.log(
            'Error saving cart:',
            error,
        );
    }
};

export const loadCartProducts = async () => {
    try {
        const data = await AsyncStorage.getItem(CART_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.log('Error loading cart:', error);
        return [];
    }
};

export const clearCartStorage = async () => {
    try {
        await AsyncStorage.removeItem(CART_KEY);
    } catch (error) {
        console.log(
            'Error clearing cart:',
            error,
        );
    }
};

export const removeCartItem = async (productId: number) => {
    try {
        const items = await loadCartProducts();
        const updatedItems = items.filter(
            (item: any) => item.product.id !== productId,
        );
        await saveCartProducts(updatedItems);
    } catch (error) {
        console.log('Error removing cart item', error);
    }
};