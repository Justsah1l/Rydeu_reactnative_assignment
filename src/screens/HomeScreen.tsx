import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { AppDispatch, RootState } from '../store/store';
import CustomCalendar from '../components/CustomCalendar';
import TimePicker from '../components/TimePicker';
import moment from 'moment';
import { theme } from '../utils/theme';

const HomeScreen = () => {
    const dispatch = useDispatch<AppDispatch>();
    const user = useSelector((state: RootState) => state.auth.user);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const formatSelectedDateTime = () => {
        if (!selectedDate) return 'Select a Date';
        const dateStr = moment(selectedDate).format('ddd, MMM D, YYYY');
        if (selectedTime) {
            return `${dateStr} at ${selectedTime}`;
        }
        return dateStr;
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Image
                        source={require('../assets/images/mainhead.png')}
                        style={styles.headerLogo}
                        resizeMode="contain"
                    />
                    <View>
                        <Text style={styles.greeting}>Hello,</Text>
                        <Text style={styles.username}>{user?.email || 'User'}</Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.logoutButton} onPress={() => dispatch(logout())}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }}>

                <View style={styles.selectionCard}>
                    <Text style={styles.selectionLabel}>Your Selection for booking</Text>
                    <Text style={styles.selectionValue}>{formatSelectedDateTime()}</Text>
                </View>

                <Text style={styles.sectionTitle}>Select Date</Text>
                <CustomCalendar
                    onDateSelect={setSelectedDate}
                    selectedDate={selectedDate}
                />

                {selectedDate && (
                    <>
                        <Text style={styles.sectionTitle}>Select Time</Text>
                        <TimePicker
                            onTimeSelect={setSelectedTime}
                            selectedTime={selectedTime}
                        />
                    </>
                )}

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        backgroundColor: theme.colors.background,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerLogo: {
        width: 40,
        height: 20,
        marginRight: 10,
    },
    greeting: {
        fontSize: theme.fontSizes.small,
        color: theme.colors.textLight,
    },
    username: {
        fontSize: theme.fontSizes.large,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    logoutButton: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: '#FFF0F0',
        borderRadius: 20,
    },
    logoutText: {
        color: theme.colors.error,
        fontWeight: '600',
        fontSize: theme.fontSizes.small,
    },
    content: {
        flex: 1,
        padding: 15,
    },
    selectionCard: {
        backgroundColor: theme.colors.secondary,
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
    },
    selectionLabel: {
        color: '#aaa',
        fontSize: 12,
        textTransform: 'uppercase',
        marginBottom: 5,
    },
    selectionValue: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    sectionTitle: {
        fontSize: theme.fontSizes.large,
        fontWeight: 'bold',
        color: theme.colors.secondary,
        marginTop: 10,
        marginBottom: 5,
        marginLeft: 5,
    }
});

export default HomeScreen;
