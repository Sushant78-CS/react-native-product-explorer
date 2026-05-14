import React from 'react';
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import { RootState } from '../store/store';
import { toggleFavorite } from '../store/slice/favoriteSlice';

const FavoriteScreen = () => {
    const dispatch = useDispatch();

    const favorites = useSelector(
        (state: RootState) => state.favorite.items,
    );

    if (favorites.length === 0) {
        return (
            <SafeAreaView style={styles.emptyContainer}>

                <Text style={styles.emptyTitle}>
                    No Favorites Yet
                </Text>

                <Text style={styles.emptySubtitle}>
                    Save products to view them here.
                </Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerTitle}>
                    Favorites
                </Text>

                <Text style={styles.headerSubtitle}>
                    {favorites.length} saved products
                </Text>
            </View>

            <FlatList
                data={favorites}
                keyExtractor={item => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image
                            source={{ uri: item.thumbnail }}
                            style={styles.image}
                            resizeMode="contain"
                        />

                        <View style={styles.contentContainer}>
                            <View style={styles.topRow}>
                                <Text
                                    numberOfLines={1}
                                    style={styles.title}
                                >
                                    {item.title}
                                </Text>

                                <Text style={styles.price}>
                                    ${item.price}
                                </Text>
                            </View>

                            <Text
                                numberOfLines={2}
                                style={styles.description}
                            >
                                {item.description}
                            </Text>

                            <View style={styles.bottomRow}>
                                <View style={styles.ratingBadge}>
                                    <Text style={styles.ratingText}>
                                        {item.rating}
                                    </Text>
                                </View>

                                <TouchableOpacity
                                    style={styles.removeButton}
                                    onPress={() =>
                                        dispatch(toggleFavorite(item))
                                    }
                                >
                                    <Text style={styles.removeButtonText}>
                                        Remove
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                )}
            />
        </SafeAreaView>
    );
};

export default FavoriteScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },

    headerContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 12,
        backgroundColor: '#fff',
    },

    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#111827',
    },

    headerSubtitle: {
        marginTop: 4,
        fontSize: 14,
        color: '#6b7280',
    },

    listContent: {
        paddingVertical: 16,
    },

    card: {
        flexDirection: 'row',
        marginHorizontal: 16,
        marginBottom: 16,
        backgroundColor: '#fff',
        borderRadius: 18,
        overflow: 'hidden',
        elevation: 3,
    },

    image: {
        width: 120,
        height: 140,
        backgroundColor: '#f3f4f6',
    },

    contentContainer: {
        flex: 1,
        padding: 14,
        justifyContent: 'space-between',
    },

    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    title: {
        flex: 1,
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
        marginRight: 10,
    },

    price: {
        fontSize: 16,
        fontWeight: '800',
        color: '#2563eb',
    },

    description: {
        marginTop: 10,
        fontSize: 13,
        lineHeight: 20,
        color: '#6b7280',
    },

    bottomRow: {
        marginTop: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    ratingBadge: {
        backgroundColor: '#fef3c7',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
    },

    ratingText: {
        color: '#92400e',
        fontWeight: '700',
        fontSize: 12,
    },

    removeButton: {
        backgroundColor: '#fee2e2',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 10,
    },

    removeButtonText: {
        color: '#dc2626',
        fontWeight: '700',
        fontSize: 13,
    },

    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingHorizontal: 24,
    },

    emptyEmoji: {
        fontSize: 56,
        marginBottom: 16,
    },

    emptyTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#111827',
    },

    emptySubtitle: {
        marginTop: 8,
        textAlign: 'center',
        fontSize: 15,
        lineHeight: 24,
        color: '#6b7280',
    },
});