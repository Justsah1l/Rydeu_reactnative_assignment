import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

interface TimePickerProps {
    onTimeSelect: (time: string) => void;
    selectedTime: string | null;
}

const TimePicker: React.FC<TimePickerProps> = ({ onTimeSelect, selectedTime }) => {
    const times = [];
    for (let i = 0; i < 24; i++) {
        const hour = i.toString().padStart(2, '0');
        times.push(`${hour}:00`);
        times.push(`${hour}:30`);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Select Time</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
                {times.map((time, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[styles.timeChip, selectedTime === time && styles.selectedTimeChip]}
                        onPress={() => onTimeSelect(time)}
                    >
                        <Text style={[styles.timeText, selectedTime === time && styles.selectedTimeText]}>
                            {time}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 20,
        marginBottom: 10,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
        paddingHorizontal: 5
    },
    scroll: {
        paddingVertical: 5,
    },
    timeChip: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: '#f0f0f0',
        borderRadius: 20,
        marginRight: 10,
        borderWidth: 1,
        borderColor: 'transparent'
    },
    selectedTimeChip: {
        backgroundColor: '#FF4D4D',
        borderColor: '#FF4D4D',
    },
    timeText: {
        color: '#333',
        fontWeight: '500'
    },
    selectedTimeText: {
        color: '#fff',
        fontWeight: 'bold'
    }
});

export default TimePicker;
