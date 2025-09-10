import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';

const NotesScreen = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const [searchQuery, setSearchQuery] = useState('');
  const [items, setItems] = useState([
    { id: '1', type: 'folder', name: 'Mathematics' },
    { id: '2', type: 'folder', name: 'Physics' },
    { id: '3', type: 'note', title: 'My first note', content: 'This is the content of my first note.' },
    { id: '4', type: 'note', title: 'Another note', content: 'Some more text here.' },
    { id: '5', type: 'folder', name: 'History' },
    { id: '6', type: 'note', title: 'Shopping list', content: 'Milk, bread, eggs.' },
  ]);

  const filteredItems = items.filter(item => {
    if (item.type === 'folder') {
      return item.name.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return item.title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const renderItem = ({ item }) => {
    if (item.type === 'folder') {
      return (
        <TouchableOpacity style={styles.itemContainer}>
          <Text style={styles.folderName}>{item.name}</Text>
        </TouchableOpacity>
      );
    }
    return (
      <Link href={{ pathname: `/note/${item.id}`, params: { ...item } }} asChild>
        <TouchableOpacity style={styles.itemContainer}>
          <Text style={styles.noteTitle}>{item.title}</Text>
        </TouchableOpacity>
      </Link>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Notes</Text>
      <TextInput
        style={styles.searchBar}
        placeholder="Search notes and folders..."
        placeholderTextColor={colors.text}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        style={styles.list}
      />
      <Link href="/note/new" asChild>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </Link>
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
  searchBar: {
    height: 40,
    backgroundColor: colors.card,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
    color: colors.text,
  },
  list: {
    flex: 1,
  },
  itemContainer: {
    backgroundColor: colors.card,
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
  },
  folderName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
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
});

export default NotesScreen;
