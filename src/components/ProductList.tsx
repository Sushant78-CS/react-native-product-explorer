import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native'
import React, { useEffect } from 'react'
import { Product } from '../types/product'
import ProductCard from './ProductCard';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { toggleFavorite } from '../store/slice/favoriteSlice';
import { saveFavoriteProducts } from '../utils/storage/favoriteStorage';
import { saveCartProducts } from '../utils/storage/cartStorage';
import { addToCart } from '../store/slice/cartSlice';

const ProductList = ({ item, onLoadMore, loading }: { item: Product[], onLoadMore: () => void, loading: boolean }) => {

    const dispatch = useDispatch();

    const favorites = useSelector((state: RootState) => state.favorite.items)
    const cartItems = useSelector((state: RootState) => state.cart.items)

    useEffect(() => {
        saveFavoriteProducts(favorites)
    }, [favorites])

    useEffect(() => {
        saveCartProducts(cartItems)
    }, [cartItems])

    const isInFavorite = (item: Product) => favorites.some((fav) => fav.id === item.id)

    const isInCart = (item: Product) => cartItems.some((cartItem) => cartItem.product.id === item.id)

    const onAddToCart = (item: Product) => {
        dispatch(addToCart(item));
    }

    const onToggleFavorite = (item: Product) => {
        dispatch(toggleFavorite(item));
    }

    return (
        <FlatList
            data={item}
            keyExtractor={item => Math.random().toString()}
            // keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
                <ProductCard
                    item={item}
                    isInCart={isInCart(item)}
                    onToggleFavorite={() => onToggleFavorite(item)}
                    onAddToCart={() => onAddToCart(item)}
                    isInFavorite={isInFavorite(item)}
                />
            )}
            onEndReachedThreshold={0.5}
            onEndReached={onLoadMore}
            ListFooterComponent={
                loading ? (
                    <View style={styles.footerLoader}>
                        <ActivityIndicator size="large" color={'#000'} />
                    </View>
                ) : null
            }
        />
    )
}

export default ProductList

const styles = StyleSheet.create({
    footerLoader: {
        paddingVertical: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
});