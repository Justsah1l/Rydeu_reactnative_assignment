import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../store/slices/authSlice';
import { RootState, AppDispatch } from '../store/store';
import { theme } from '../utils/theme';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch<AppDispatch>();
    const { isLoading, error } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        if (error) {
            Alert.alert(
                "Login Failed",
                `${error}\n\nHint: Use rydeu@email10p.org / 123456 (Given in assignment jd)`
            );
            dispatch(clearError());
        }
    }, [error, dispatch]);

    const handleLogin = () => {
        if (!email || !password) {
            Alert.alert("Error", "Please enter valid credentials");
            return;
        }
        dispatch(login({ email, password, type: 'customer' }));
    };

    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <Image
                    source={require('../assets/images/mainhead.png')}
                    style={styles.logo}
                    resizeMode="contain"
                />
            </View>


            <View style={styles.inputContainer}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    placeholderTextColor={theme.colors.textLight}
                />
            </View>

            <View style={styles.inputContainer}>
                <Text style={styles.label}>Password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    placeholderTextColor={theme.colors.textLight}
                />
            </View>

            <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={isLoading}>
                {isLoading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Login</Text>
                )}
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: theme.spacing.medium,
        backgroundColor: theme.colors.background,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: theme.spacing.large,
    },
    logo: {
        width: 200,
        height: 100,
    },
    title: {
        fontSize: theme.fontSizes.title,
        fontWeight: 'bold',
        marginBottom: theme.spacing.xlarge,
        textAlign: 'center',
        color: theme.colors.secondary,
    },
    inputContainer: {
        marginBottom: theme.spacing.medium,
    },
    label: {
        marginBottom: 5,
        color: theme.colors.textLight,
    },
    input: {
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 8,
        padding: 12,
        fontSize: theme.fontSizes.medium,
        backgroundColor: theme.colors.inputBackground,
        color: theme.colors.text,
    },
    button: {
        backgroundColor: theme.colors.primary,
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: theme.spacing.medium,
    },
    buttonText: {
        color: '#fff',
        fontSize: theme.fontSizes.large,
        fontWeight: '600',
    },
});

export default LoginScreen;
