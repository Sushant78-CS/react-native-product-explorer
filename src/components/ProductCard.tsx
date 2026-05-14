import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Product } from '../types/product'

interface ProductCardProps {
    item: Product;
    isInCart: boolean;
    onToggleFavorite: () => void;
    isInFavorite: boolean;
    onAddToCart: () => void;
}

const ProductCard = ({ item, isInCart, onToggleFavorite, isInFavorite, onAddToCart }: ProductCardProps) => {
    return (
        <View style={styles.card}>
            <Image
                source={{ uri: item.thumbnail }}
                style={styles.image}
                resizeMode="contain"
            />

            <View style={styles.contentContainer}>
                <View style={styles.headerRow}>
                    <Text numberOfLines={1} style={styles.title}>
                        {item.title}
                    </Text>

                    <Text style={styles.price}>${item.price}</Text>
                </View>

                <Text numberOfLines={2} style={styles.description}>
                    {item.description}
                </Text>

                <View style={styles.footerRow}>
                    <View style={styles.ratingContainer}>
                        <Text style={styles.rating}>{item.rating}</Text>
                    </View>

                    <Text style={styles.category}>{item.category}</Text>
                </View>
                <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.favoriteButton} onPress={onToggleFavorite}>
                        <Text style={styles.favoriteText}>
                            {isInFavorite ? 'Added to Favorites' : 'Add to Favorites'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.cartButton} onPress={onAddToCart}>
                        <Text style={[styles.cartText]}>
                            {isInCart
                                ? 'Added to cart'
                                : 'Add to Cart'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default ProductCard

const styles = StyleSheet.create({
    card: {
        marginHorizontal: 16,
        marginBottom: 16,
        backgroundColor: '#fff',
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 4,
    },

    image: {
        width: '100%',
        height: 220,
        backgroundColor: '#f3f4f6',
    },

    contentContainer: {
        padding: 16,
    },

    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },

    title: {
        flex: 1,
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
        marginRight: 10,
    },

    price: {
        fontSize: 18,
        fontWeight: '800',
        color: '#2563eb',
    },

    description: {
        fontSize: 14,
        lineHeight: 22,
        color: '#6b7280',
        marginBottom: 14,
    },

    footerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    ratingContainer: {
        backgroundColor: '#fef3c7',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 999,
    },

    rating: {
        color: '#92400e',
        fontWeight: '600',
        fontSize: 13,
    },

    category: {
        fontSize: 13,
        fontWeight: '600',
        color: '#4b5563',
        textTransform: 'capitalize',
    },

    footerLoader: {
        paddingVertical: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },

    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
    },

    favoriteButton: {
        flex: 1,
        backgroundColor: '#fee2e2',
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
        marginRight: 8,
    },

    favoriteText: {
        color: '#dc2626',
        fontWeight: '700',
        fontSize: 14,
    },

    cartButton: {
        flex: 1,
        backgroundColor: '#2563eb',
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },

    cartText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 14,
    }
})