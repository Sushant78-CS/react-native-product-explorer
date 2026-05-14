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

import {
    clearCart,
    decreaseQuantity,
    increaseQuantity,
    removeFromCart,
} from '../store/slice/cartSlice';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const CartScreen = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation<NavigationProp>();
    const cartItems = useSelector(
        (state: RootState) => state.cart.items,
    );

    const totalPrice = cartItems.reduce(
        (total, item) => {
            return (
                total +
                item.product.price * item.quantity
            );
        },
        0,
    );

    if (cartItems.length === 0) {
        return (
            <SafeAreaView style={styles.emptyContainer}>

                <Text style={styles.emptyTitle}>
                    Your Cart Is Empty
                </Text>

                <Text style={styles.emptySubtitle}>
                    Add products to your cart to see them here.
                </Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView edges={["top", "bottom"]} style={styles.container}>
            <View style={styles.headerContainer}>
                <View>
                    <Text style={styles.headerTitle}>
                        Shopping Cart
                    </Text>

                    <Text style={styles.headerSubtitle}>
                        {cartItems.length} items added
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.clearButton}
                    onPress={() => dispatch(clearCart())}
                >
                    <Text style={styles.clearButtonText}>
                        Clear
                    </Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={cartItems}
                keyExtractor={item =>
                    item.product.id.toString()
                }
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image
                            source={{ uri: item.product.thumbnail }}
                            style={styles.image}
                            resizeMode="contain"
                        />

                        <View style={styles.contentContainer}>
                            <Text numberOfLines={1} style={styles.title}>
                                {item.product.title}
                            </Text>

                            <Text style={styles.price}>
                                ${item.product.price}
                            </Text>

                            <View style={styles.bottomRow}>
                                <View style={styles.quantityContainer}>
                                    <TouchableOpacity
                                        style={styles.quantityButton}
                                        onPress={() => dispatch(decreaseQuantity(item.product.id))}
                                    >
                                        <Text style={styles.quantityText}>
                                            -
                                        </Text>
                                    </TouchableOpacity>

                                    <Text style={styles.quantityValue}>
                                        {item.quantity}
                                    </Text>

                                    <TouchableOpacity
                                        style={styles.quantityButton}
                                        onPress={() => dispatch(increaseQuantity(item.product.id))}>
                                        <Text style={styles.quantityText}>
                                            +
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                <TouchableOpacity
                                    style={styles.removeButton}
                                    onPress={() => dispatch(removeFromCart(item.product.id))}>
                                    <Text style={styles.removeButtonText}>
                                        Remove
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                )}
            />
            <View style={styles.checkoutContainer}>
                <View>
                    <Text style={styles.totalLabel}>
                        Total Price
                    </Text>

                    <Text style={styles.totalPrice}>
                        ${totalPrice.toFixed(2)}
                    </Text>
                </View>
                <TouchableOpacity onPress={() => navigation.navigate('Checkout')} style={styles.checkoutButton}>
                    <Text style={styles.checkoutButtonText}>
                        Checkout
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default CartScreen;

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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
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

    clearButton: {
        backgroundColor: '#fee2e2',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
    },

    clearButtonText: {
        color: '#dc2626',
        fontWeight: '700',
        fontSize: 13,
    },

    listContent: {
        paddingVertical: 16,
        paddingBottom: 140,
    },

    card: {
        flexDirection: 'row',
        marginHorizontal: 16,
        marginBottom: 16,
        backgroundColor: '#fff',
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 3,
    },

    image: {
        width: 120,
        height: 150,
        backgroundColor: '#f3f4f6',
    },

    contentContainer: {
        flex: 1,
        padding: 14,
        justifyContent: 'space-between',
    },

    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
    },

    price: {
        marginTop: 6,
        fontSize: 18,
        fontWeight: '800',
        color: '#2563eb',
    },

    bottomRow: {
        marginTop: 18,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f3f4f6',
        borderRadius: 12,
        paddingHorizontal: 6,
        paddingVertical: 4,
    },

    quantityButton: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 8,
    },

    quantityText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
    },

    quantityValue: {
        marginHorizontal: 14,
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
    },

    removeButton: {
        backgroundColor: '#fee2e2',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 10,
    },

    removeButtonText: {
        color: '#dc2626',
        fontWeight: '700',
        fontSize: 13,
    },

    checkoutContainer: {
        position: 'absolute',
        left: 16,
        right: 16,
        bottom: 60,
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingVertical: 18,
        borderRadius: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 10,
    },

    totalLabel: {
        fontSize: 13,
        color: '#6b7280',
        marginBottom: 4,
    },

    totalPrice: {
        fontSize: 24,
        fontWeight: '800',
        color: '#111827',
    },

    checkoutButton: {
        backgroundColor: '#2563eb',
        paddingHorizontal: 28,
        paddingVertical: 16,
        borderRadius: 16,
    },

    checkoutButtonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '700',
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
