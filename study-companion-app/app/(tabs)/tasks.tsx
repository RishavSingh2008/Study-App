import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, TextInput, Button, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';

const subjectColors = {
  Mathematics: '#007AFF', // Blue
  Physics: '#34C759',     // Green
  History: '#FF9500',      // Orange
  Literature: '#AF52DE',  // Purple
  Default: '#8E8E93',      // Gray
};

const TasksScreen = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const [tasks, setTasks] = useState([
    { id: '1', subject: 'Mathematics', task: 'Complete Chapter 5 exercises', dueDate: 'Tomorrow', completed: false },
    { id: '2', subject: 'Physics', task: 'Prepare for lab report', dueDate: 'Friday', completed: false },
    { id: '3', subject: 'History', task: 'Read Chapter 3', dueDate: 'Monday', completed: true },
  ]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTask, setNewTask] = useState('');
  const [newSubject, setNewSubject] = useState('');

  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const toggleTaskCompletion = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const addTask = () => {
    if (newTask.trim() === '') return;
    const newId = (tasks.length + 1).toString();
    const subject = newSubject.trim() === '' ? 'General' : newSubject;
    setTasks([...tasks, { id: newId, subject, task: newTask, dueDate: 'Sometime', completed: false }]);
    setNewTask('');
    setNewSubject('');
    setModalVisible(false);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const renderTask = ({ item }) => (
    <View style={[styles.taskItem, item.completed && styles.completedTaskItem]}>
      <TouchableOpacity onPress={() => toggleTaskCompletion(item.id)} style={styles.checkbox}>
        {item.completed && <View style={styles.checked} />}
      </TouchableOpacity>
      <View style={styles.taskDetails}>
        <Text style={[styles.taskText, item.completed && styles.completedTaskText]}>{item.task}</Text>
        <View style={styles.subjectContainer}>
          <View style={[styles.subjectColor, { backgroundColor: subjectColors[item.subject] || subjectColors.Default }]} />
          <Text style={styles.subjectText}>{item.subject}</Text>
        </View>
      </View>
      <TouchableOpacity onPress={() => deleteTask(item.id)} style={styles.deleteButton}>
        <Ionicons name="trash-outline" size={24} color="red" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Task & Assignment Tracker</Text>
      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={item => item.id}
        style={styles.list}
      />
      <Pressable
        onPressIn={() => (scale.value = withSpring(0.9))}
        onPressOut={() => (scale.value = withSpring(1))}
        onPress={() => setModalVisible(true)}
      >
        <Animated.View style={[styles.addButton, animatedStyle]}>
          <Text style={styles.addButtonText}>+</Text>
        </Animated.View>
      </Pressable>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Add New Task</Text>
            <TextInput
              style={styles.input}
              placeholder="Task description"
              value={newTask}
              onChangeText={setNewTask}
              placeholderTextColor={colors.text}
            />
            <TextInput
              style={styles.input}
              placeholder="Subject (e.g., Mathematics)"
              value={newSubject}
              onChangeText={setNewSubject}
              placeholderTextColor={colors.text}
            />
            <Button title="Add Task" onPress={addTask} color={colors.primary} />
            <View style={{ marginTop: 10 }}>
              <Button title="Cancel" onPress={() => setModalVisible(false)} color="red" />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
    paddingTop: 50,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  completedTaskItem: {
    backgroundColor: '#3a5a40', // A darker green for dark mode
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  checked: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.primary,
  },
  taskDetails: {
    flex: 1,
  },
  taskText: {
    fontSize: 16,
    color: colors.text,
  },
  completedTaskText: {
    textDecorationLine: 'line-through',
    color: colors.text,
    opacity: 0.5,
  },
  subjectContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  subjectColor: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 5,
  },
  subjectText: {
    fontSize: 14,
    color: colors.text,
    opacity: 0.7,
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 30,
    lineHeight: 30,
  },
  deleteButton: {
    padding: 5,
    marginLeft: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    width: '80%',
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    marginBottom: 15,
    color: colors.text,
  },
  input: {
    width: '100%',
    height: 40,
    backgroundColor: colors.background,
    color: colors.text,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    paddingHorizontal: 10,
  },
});

export default TasksScreen;
