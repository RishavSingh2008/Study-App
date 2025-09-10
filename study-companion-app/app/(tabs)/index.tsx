import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';

const HomeScreen = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const user = {
    name: 'Student',
  };

  const schedule = [
    { time: '09:00 AM', subject: 'Mathematics' },
    { time: '11:00 AM', subject: 'Physics' },
    { time: '02:00 PM', subject: 'History' },
  ];

  const assignments = [
    { subject: 'Mathematics', task: 'Chapter 5 exercises', dueDate: 'Tomorrow' },
    { subject: 'Physics', task: 'Lab report', dueDate: 'Friday' },
  ];

  const motivationalQuote = {
    text: 'The beautiful thing about learning is that no one can take it away from you.',
    author: 'B.B. King',
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Good morning, {user.name}!</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Schedule</Text>
          <Link href="/calendar" asChild>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View Calendar</Text>
            </TouchableOpacity>
          </Link>
        </View>
        {schedule.map((item, index) => (
          <View key={index} style={styles.scheduleItem}>
            <Text style={styles.scheduleTime}>{item.time}</Text>
            <Text style={styles.scheduleSubject}>{item.subject}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Assignments</Text>
        {assignments.map((item, index) => (
          <View key={index} style={styles.assignmentItem}>
            <Text style={styles.assignmentSubject}>{item.subject}</Text>
            <Text style={styles.assignmentTask}>{item.task}</Text>
            <Text style={styles.assignmentDueDate}>Due: {item.dueDate}</Text>
          </View>
        ))}
      </View>

      <Link href="/note/new" asChild>
        <TouchableOpacity style={styles.quickNoteButton}>
          <Text style={styles.quickNoteButtonText}>+ Quick Note</Text>
        </TouchableOpacity>
      </Link>

      <View style={styles.quoteSection}>
        <Text style={styles.quoteText}>"{motivationalQuote.text}"</Text>
        <Text style={styles.quoteAuthor}>- {motivationalQuote.author}</Text>
      </View>
    </ScrollView>
  );
};

const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  viewAllText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
  scheduleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  scheduleTime: {
    fontSize: 16,
    color: colors.text,
    opacity: 0.7,
  },
  scheduleSubject: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  assignmentItem: {
    backgroundColor: colors.card,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  assignmentSubject: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#34C759', // Keep green for distinction
  },
  assignmentTask: {
    fontSize: 16,
    color: colors.text,
    marginTop: 5,
  },
  assignmentDueDate: {
    fontSize: 14,
    color: colors.text,
    opacity: 0.7,
    marginTop: 5,
    textAlign: 'right',
  },
  quickNoteButton: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  quickNoteButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  quoteSection: {
    backgroundColor: colors.card,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  quoteText: {
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    color: colors.text,
  },
  quoteAuthor: {
    fontSize: 14,
    marginTop: 10,
    color: colors.text,
    opacity: 0.7,
  },
});

export default HomeScreen;
