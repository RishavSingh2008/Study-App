import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { BarChart, LineChart, PieChart } from 'react-native-chart-kit';
import { useTheme } from '../../context/ThemeContext';

const screenWidth = Dimensions.get('window').width;

const ProgressTrackerScreen = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const studyHoursData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{ data: [2, 3, 1.5, 4, 2.5, 5, 1] }],
  };

  const tasksCompletedData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [{ data: [5, 7, 6, 9], color: (opacity = 1) => colors.primary, strokeWidth: 2 }],
    legend: ['Tasks Completed'],
  };

  const subjectPerformanceData = [
    { name: 'Math', hours: 10, color: '#007AFF', legendFontColor: colors.text, legendFontSize: 15 },
    { name: 'Physics', hours: 8, color: '#34C759', legendFontColor: colors.text, legendFontSize: 15 },
    { name: 'History', hours: 6, color: '#FF9500', legendFontColor: colors.text, legendFontSize: 15 },
    { name: 'Literature', hours: 5, color: '#AF52DE', legendFontColor: colors.text, legendFontSize: 15 },
  ];

  const chartConfig = {
    backgroundGradientFrom: colors.card,
    backgroundGradientTo: colors.card,
    color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`, // Using a fixed color for the chart itself for now
    labelColor: (opacity = 1) => colors.text,
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
  };

  return (
    <ScrollView style={styles.container}>
      {/* The header is now handled by the navigator, so this Text component can be removed or kept as a sub-header */}
      {/* <Text style={styles.headerText}>Progress Tracker</Text> */}

      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Weekly Study Hours</Text>
        <BarChart
          data={studyHoursData}
          width={screenWidth - 40}
          height={220}
          yAxisLabel=""
          yAxisSuffix="h"
          chartConfig={chartConfig}
          verticalLabelRotation={30}
        />
      </View>

      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Tasks Completed Over Time</Text>
        <LineChart
          data={tasksCompletedData}
          width={screenWidth - 40}
          height={220}
          chartConfig={chartConfig}
        />
      </View>

      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Study Hours by Subject</Text>
        <PieChart
          data={subjectPerformanceData}
          width={screenWidth - 40}
          height={220}
          chartConfig={chartConfig}
          accessor={'hours'}
          backgroundColor={'transparent'}
          paddingLeft={'15'}
          absolute
        />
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
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  chartContainer: {
    marginBottom: 30,
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: colors.text,
  },
});

export default ProgressTrackerScreen;
