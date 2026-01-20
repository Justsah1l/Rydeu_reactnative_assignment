import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import moment from 'moment';

interface CustomCalendarProps {
    onDateSelect: (date: string) => void;
    selectedDate: string | null;
}

const CustomCalendar: React.FC<CustomCalendarProps> = ({ onDateSelect, selectedDate }) => {
    const [months, setMonths] = useState<any[]>([]);

    useEffect(() => {
        generateCalendar();
    }, []);

    const generateCalendar = () => {
        const calendarMonths = [];
        const startDate = moment();

        for (let i = 0; i < 6; i++) {
            const currentMonth = moment(startDate).add(i, 'months');
            const daysInMonth = currentMonth.daysInMonth();
            const startDay = currentMonth.startOf('month').day();
            const days = [];

            for (let j = 0; j < startDay; j++) {
                days.push(null);
            }

            for (let d = 1; d <= daysInMonth; d++) {
                days.push(currentMonth.clone().date(d));
            }

            calendarMonths.push({
                monthName: currentMonth.format('MMMM YYYY'),
                days: days
            });
        }
        setMonths(calendarMonths);
    };

    const isSelected = (date: any) => {
        if (!date || !selectedDate) return false;
        return date.format('YYYY-MM-DD') === selectedDate;
    };

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {months.map((month, index) => (
                    <View key={index} style={styles.monthContainer}>
                        <Text style={styles.monthHeader}>{month.monthName}</Text>
                        <View style={styles.daysGrid}>

                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                                <Text key={i} style={styles.dayLabel}>{d}</Text>
                            ))}
                            {month.days.map((date: any, dayIndex: number) => {
                                if (!date) {
                                    return <View key={dayIndex} style={styles.dayCell} />;
                                }
                                const selected = isSelected(date);
                                const isToday = date.isSame(moment(), 'day');

                                return (
                                    <TouchableOpacity
                                        key={dayIndex}
                                        style={[
                                            styles.dayCell,
                                            selected && styles.selectedDayCell,
                                            !selected && isToday && styles.todayCell
                                        ]}
                                        onPress={() => onDateSelect(date.format('YYYY-MM-DD'))}
                                    >
                                        <Text style={[
                                            styles.dayText,
                                            selected && styles.selectedDayText,
                                            !selected && isToday && styles.todayText
                                        ]}>
                                            {date.date()}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 350,
        backgroundColor: '#fff',
        borderRadius: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        marginTop: 10,
    },
    monthContainer: {
        marginBottom: 20,
        paddingHorizontal: 10,
    },
    monthHeader: {
        fontSize: 18,
        fontWeight: 'bold',
        marginVertical: 10,
        textAlign: 'center',
        color: '#333',
    },
    daysGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    dayLabel: {
        width: '14.28%',
        textAlign: 'center',
        color: '#aaa',
        marginBottom: 5,
        fontWeight: '600',
    },
    dayCell: {
        width: '14.28%',
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        marginBottom: 5,
    },
    selectedDayCell: {
        backgroundColor: '#FF4D4D',
    },
    todayCell: {
        borderWidth: 1,
        borderColor: '#FF4D4D',
    },
    dayText: {
        fontSize: 14,
        color: '#333',
    },
    selectedDayText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    todayText: {
        color: '#FF4D4D',
        fontWeight: 'bold',
    },
});

export default CustomCalendar;
