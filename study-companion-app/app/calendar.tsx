import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Calendar, Agenda } from 'react-native-calendars';
import { useTheme } from '../context/ThemeContext';

const subjectColors = {
  Mathematics: '#007AFF', // Blue
  Physics: '#34C759',     // Green
  History: '#FF9500',      // Orange
  Literature: '#AF52DE',  // Purple
};

const events = {
  '2024-10-10': [{ name: 'Mathematics Lecture', subject: 'Mathematics' }],
  '2024-10-11': [{ name: 'Physics Lab', subject: 'Physics' }],
  '2024-10-14': [{ name: 'History Exam', subject: 'History' }],
  '2024-10-21': [{ name: 'Literature Essay Due', subject: 'Literature' }, { name: 'Mathematics Quiz', subject: 'Mathematics' }],
};

const getMarkedDates = () => {
  const marked = {};
  for (const date in events) {
    const dots = events[date].map(event => ({
      key: event.name,
      color: subjectColors[event.subject] || 'gray',
    }));
    marked[date] = { dots };
  }
  return marked;
};

const CalendarScreen = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [viewMode, setViewMode] = useState('month');

  const renderItem = (item) => {
    return (
      <TouchableOpacity style={styles.item}>
        <Text style={styles.itemText}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  const calendarTheme = {
    backgroundColor: colors.background,
    calendarBackground: colors.card,
    textSectionTitleColor: colors.text,
    selectedDayBackgroundColor: colors.primary,
    selectedDayTextColor: '#FFFFFF',
    todayTextColor: colors.primary,
    dayTextColor: colors.text,
    textDisabledColor: '#d9e1e8',
    dotColor: colors.primary,
    selectedDotColor: '#FFFFFF',
    arrowColor: colors.primary,
    monthTextColor: colors.primary,
    indicatorColor: colors.primary,
    agendaDayTextColor: colors.primary,
    agendaDayNumColor: colors.primary,
    agendaTodayColor: '#FF9500',
    agendaKnobColor: colors.primary,
  };

  return (
    <View style={styles.container}>
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[styles.toggleButton, viewMode === 'month' && styles.activeToggle]}
          onPress={() => setViewMode('month')}
        >
          <Text style={styles.toggleText}>Month</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, viewMode === 'week' && styles.activeToggle]}
          onPress={() => setViewMode('week')}
        >
          <Text style={styles.toggleText}>Week</Text>
        </TouchableOpacity>
      </View>

      {viewMode === 'month' ? (
        <Calendar
          markingType={'multi-dot'}
          markedDates={getMarkedDates()}
          theme={calendarTheme}
        />
      ) : (
        <Agenda
          items={events}
          renderItem={renderItem}
          theme={calendarTheme}
        />
      )}
    </View>
  );
};

const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 10,
    backgroundColor: colors.card,
  },
  toggleButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: colors.background,
    marginHorizontal: 5,
  },
  activeToggle: {
    backgroundColor: colors.primary,
  },
  toggleText: {
    color: colors.text,
    fontWeight: 'bold',
  },
  item: {
    backgroundColor: colors.card,
    flex: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
    marginTop: 17
  },
  itemText: {
    color: colors.text,
    fontSize: 16
  }
});

export default CalendarScreen;
