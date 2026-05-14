import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVORITE_KEY = "favorite_products";

export const saveFavoriteProducts = async (favorites: any) => {
    try {
        await AsyncStorage.setItem(FAVORITE_KEY, JSON.stringify(favorites))
    } catch (error) {
        console.log("Error saving favorites:", error);
    }
}

export const loadFavoriteProducts = async () => {
    try {
        const data = await AsyncStorage.getItem(FAVORITE_KEY)
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.log("Error loading favorites", error);
        return [];
    }
}

export const clearAllFavorites = async () => {
    try {
        await AsyncStorage.removeItem(FAVORITE_KEY);
    } catch (error) {
        console.log("Error clearing favorites", error);
    }
}