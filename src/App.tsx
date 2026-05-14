import { Provider } from 'react-redux';
import { store } from './store/store';
import AppNavigator from './navigation/AppNavigator';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import { hydrateFavorites } from './store/slice/favoriteSlice';
import { loadFavoriteProducts } from './utils/storage/favoriteStorage';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { loadCartProducts } from './utils/storage/cartStorage';
import { hydrateCart } from './store/slice/cartSlice';

const AppContent = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const initApp = async () => {
            const storedFavorites = await loadFavoriteProducts();
            if (storedFavorites) {
                dispatch(hydrateFavorites(storedFavorites));
            }

            const cart =
                await loadCartProducts();

            dispatch(hydrateCart(cart));
        }
        initApp();
    }, [dispatch]);

    return (
        <AppNavigator />
    )
}

const App = () => {

    return (
        <Provider store={store}>
            <SafeAreaProvider>
                <NavigationContainer>
                    <StatusBar
                        barStyle="dark-content"
                        backgroundColor="#fff"
                    />
                    <AppContent />
                </NavigationContainer>
            </SafeAreaProvider>
        </Provider>
    );
};

export default App;
