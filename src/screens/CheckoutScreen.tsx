import React from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '../store/slice/cartSlice';
import { RootStackParamList } from '../types/navigation';
import { RootState } from '../store/store';

type NavigationProp =
    NativeStackNavigationProp<
        RootStackParamList
    >;

const CheckoutScreen = () => {
    const navigation =
        useNavigation<NavigationProp>();

    const dispatch = useDispatch();

    const cartItems = useSelector((state: RootState) => state.cart.items);

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
    );

    const handleContinueShopping = () => {
        dispatch(clearCart());

        navigation.reset({
            index: 0,
            routes: [{ name: 'Home' }],
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.contentContainer}>

                <Text style={styles.title}>
                    Order Successful!
                </Text>

                <Text style={styles.subtitle}>
                    Your order has been placed successfully.
                    Thank you for shopping with us.
                </Text>

                <View style={styles.infoCard}>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>
                            Status
                        </Text>

                        <Text style={styles.successText}>
                            Confirmed
                        </Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>
                            Payment
                        </Text>

                        <Text style={styles.infoValue}>
                            Successful
                        </Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>
                            Delivery
                        </Text>

                        <Text style={styles.infoValue}>
                            3 - 5 Days
                        </Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>
                            Total Amount
                        </Text>

                        <Text style={styles.totalPriceText}>
                            ${totalPrice.toFixed(2)}
                        </Text>
                    </View>
                </View>
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={handleContinueShopping}
            >
                <Text style={styles.buttonText}>
                    Continue Shopping
                </Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 24,
    },

    contentContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    iconContainer: {
        width: 120,
        height: 120,
        borderRadius: 999,
        backgroundColor: '#dcfce7',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 28,
    },

    iconText: {
        fontSize: 56,
    },

    title: {
        fontSize: 30,
        fontWeight: '800',
        color: '#111827',
        marginBottom: 12,
    },

    subtitle: {
        textAlign: 'center',
        fontSize: 16,
        lineHeight: 28,
        color: '#6b7280',
        marginBottom: 36,
    },

    infoCard: {
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 22,
        elevation: 4,
    },

    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    infoLabel: {
        fontSize: 15,
        color: '#6b7280',
        fontWeight: '600',
    },

    infoValue: {
        fontSize: 15,
        color: '#111827',
        fontWeight: '700',
    },

    successText: {
        fontSize: 15,
        color: '#16a34a',
        fontWeight: '800',
    },

    divider: {
        height: 1,
        backgroundColor: '#e5e7eb',
        marginVertical: 18,
    },

    button: {
        backgroundColor: '#2563eb',
        paddingVertical: 18,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },

    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '800',
    },
    totalPriceText: {
        fontSize: 18,
        fontWeight: '800',
        color: '#2563eb',
    },
});
