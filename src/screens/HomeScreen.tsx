import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,

    ActivityIndicator,
    TouchableOpacity,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { Product } from '../types/product';
import { getProducts } from '../api/productApi';
import ProductList from '../components/ProductList';
import SearchBar from '../components/SearchBar';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

const HomeScreen = () => {
    const LIMIT = 10;
    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState<Product[]>([]);
    const [initialLoading, setInitialLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [query, setQuery] = useState<string>('');
    const [debouncedQuery, setDebouncedQuery] = useState<string>(query);

    type NavigationType = NativeStackNavigationProp<RootStackParamList>;
    const navigation = useNavigation<NavigationType>();

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(query)
        }, 500);
        return () => clearTimeout(timer);
    }, [query]);

    useEffect(() => {
        resetAndFetch();
    }, [debouncedQuery]);

    const fetchProducts = async (reset: boolean = false) => {
        try {
            if (!reset && (loading || !hasMore)) return;
            if (page === 0) {
                setInitialLoading(true);
            } else {
                setLoading(true);
            }
            // const skip = page * LIMIT;
            const currentPage = reset ? 0 : page;
            const skip = currentPage * LIMIT;

            const response = await getProducts(LIMIT, skip, debouncedQuery);

            if (reset) {
                setProducts(response.products)
            } else {
                setProducts(prev => [...prev, ...response.products])
            }

            if (response.products.length < LIMIT) {
                setHasMore(false)
            }
            setPage(currentPage + 1)
        } catch (error) {
            console.log('ERROR:', error);
        } finally {
            setInitialLoading(false);
            setLoading(false);
        }
    };

    const resetAndFetch = async () => {
        setPage(0);
        setHasMore(true);
        await fetchProducts(true);
    }

    return (
        <SafeAreaView
            edges={['top', 'bottom']}
            style={styles.container}
        >
            <View style={styles.headerRow}>

                <View style={{ flex: 1 }}>
                    <SearchBar
                        value={query}
                        onChangeText={(value) => {
                            setQuery(value);
                        }}
                    />
                </View>

                <TouchableOpacity
                    style={styles.favoriteNavButton}
                    onPress={() =>
                        navigation.navigate('Favorite')
                    }
                >
                    <Text style={styles.iconText}>
                        ❤️
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.cartNavButton}
                    onPress={() =>
                        navigation.navigate('Cart')
                    }
                >
                    <Text style={styles.iconText}>
                        🛒
                    </Text>
                </TouchableOpacity>

            </View>

            {initialLoading ? (
                <View style={styles.loader}>
                    <ActivityIndicator
                        size="large"
                        color="#000"
                    />

                    <Text style={styles.loadingText}>
                        Loading...
                    </Text>
                </View>
            ) :
                products.length === 0 ?
                    <View style={styles.empty}>
                        <Text style={styles.emptyText}>No products found</Text>
                    </View>
                    :
                    (
                        <ProductList
                            item={products}
                            onLoadMore={() => {
                                if (!loading && hasMore) {
                                    fetchProducts();
                                }
                            }}
                            loading={loading}
                        />
                    )
            }
        </SafeAreaView>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 10,
    },

    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    card: {
        padding: 16,
        marginHorizontal: 12,
        marginVertical: 8,
        borderRadius: 12,
        backgroundColor: '#f5f5f5',
    },
    empty: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    emptyText: {
        fontSize: 16,
        color: '#000',
    },
    footerLoader: {
        padding: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 10,
    },

    favoriteNavButton: {
        width: 50,
        height: 50,
        borderRadius: 14,
        backgroundColor: '#fee2e2',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
    },

    cartNavButton: {
        width: 50,
        height: 50,
        borderRadius: 14,
        backgroundColor: '#dbeafe',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
    },

    iconText: {
        fontSize: 22,
    },
});