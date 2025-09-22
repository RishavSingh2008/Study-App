import { Text, View, StyleSheet, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from 'expo-router';

// In a real app, this data would be fetched from a service or API
const courses = [
  {
    id: '1',
    title: 'Introduction to React Native',
    lessons: [
      { id: '1', title: 'Lesson 1: Introduction', content: 'This is the introduction to React Native.' },
      { id: '2', title: 'Lesson 2: Components', content: 'Learn about the core components of React Native.' },
      { id: '3', title: 'Lesson 3: State and Props', content: 'Understand how to manage state and props in your components.' },
    ],
  },
  {
    id: '2',
    title: 'Advanced JavaScript Concepts',
    lessons: [
      { id: '1', title: 'Lesson 1: Closures', content: 'An in-depth look at closures in JavaScript.' },
      { id: '2', title: 'Lesson 2: Async/Await', content: 'Master asynchronous JavaScript with async/await.' },
      { id: '3', title: 'Lesson 3: ES6 Modules', content: 'Learn how to use ES6 modules to organize your code.' },
    ],
  },
  {
    id: '3',
    title: 'UI/UX Design Fundamentals',
    lessons: [
      { id: '1', title: 'Lesson 1: Color Theory', content: 'The fundamentals of color theory in UI design.' },
      { id: '2', title: 'Lesson 2: Typography', content: 'Learn how to use typography to create readable and beautiful interfaces.' },
      { id: '3', title: 'Lesson 3: User Research', content: 'An introduction to user research methods.' },
    ],
  },
];

export default function LessonDetail() {
  const router = useRouter();
  const { id, courseId } = useLocalSearchParams();

  const course = courses.find(c => c.id === courseId);
  const lesson = course?.lessons.find(l => l.id === id);

  if (!lesson) {
    return (
      <View style={styles.container}>
        <Text>Lesson not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.lessonTitle}>{lesson.title}</Text>
      <Text style={styles.lessonContent}>{lesson.content}</Text>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Go Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  lessonTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  lessonContent: {
    fontSize: 16,
    lineHeight: 24,
    flex: 1,
  },
  backButton: {
    padding: 15,
    backgroundColor: '#007bff',
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
