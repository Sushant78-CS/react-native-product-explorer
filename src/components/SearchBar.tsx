import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'

interface SearchBarProps {
    value: string;
    onChangeText: (text: string) => void;
}

const SearchBar = ({ value, onChangeText }: SearchBarProps) => {
    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Search products…"
                placeholderTextColor="#9ca3af"
                value={value}
                onChangeText={onChangeText}
                style={styles.input}
            />
        </View>
    )
}

export default SearchBar

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 14,
        paddingBottom: 10,
    },
    input: {
        height: 48,
        backgroundColor: '#f3f4f6',
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#111827',
        borderWidth: 1,
        borderColor: '#e5e7eb',
    },
})