import { Text, View, StyleSheet, ScrollView, Image, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from 'expo-router';

const courses = [
  {
    id: '1',
    title: 'Introduction to React Native',
    description: 'Learn the basics of building cross-platform mobile apps with React Native.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    lessons: [
      { id: '1', title: 'Lesson 1: Introduction' },
      { id: '2', title: 'Lesson 2: Components' },
      { id: '3', title: 'Lesson 3: State and Props' },
    ],
  },
  {
    id: '2',
    title: 'Advanced JavaScript Concepts',
    description: 'Deep dive into modern JavaScript features like async/await, closures, and more.',
    image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    lessons: [
      { id: '1', title: 'Lesson 1: Closures' },
      { id: '2', title: 'Lesson 2: Async/Await' },
      { id: '3', title: 'Lesson 3: ES6 Modules' },
    ],
  },
  {
    id: '3',
    title: 'UI/UX Design Fundamentals',
    description: 'Learn the principles of creating beautiful and user-friendly interfaces.',
    image: 'https://images.unsplash.com/photo-1581287053822-fd7bf4f4bf3f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    lessons: [
      { id: '1', title: 'Lesson 1: Color Theory' },
      { id: '2', title: 'Lesson 2: Typography' },
      { id: '3', title: 'Lesson 3: User Research' },
    ],
  },
];

export default function CourseDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const course = courses.find(c => c.id === id);

  if (!course) {
    return (
      <View style={styles.container}>
        <Text>Course not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: course.image }} style={styles.courseImage} />
      <View style={styles.courseInfo}>
        <Text style={styles.courseTitle}>{course.title}</Text>
        <Text style={styles.courseDescription}>{course.description}</Text>
      </View>
      <View style={styles.lessonsContainer}>
        <Text style={styles.lessonsTitle}>Lessons</Text>
        {course.lessons.map(lesson => (
          <Pressable key={lesson.id} style={styles.lessonItem} onPress={() => router.push(`/lesson/${lesson.id}?courseId=${course.id}`)}>
            <Text style={styles.lessonTitle}>{lesson.title}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Go Back</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  courseImage: {
    width: '100%',
    height: 250,
  },
  courseInfo: {
    padding: 20,
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  courseDescription: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  lessonsContainer: {
    paddingHorizontal: 20,
  },
  lessonsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  lessonItem: {
    backgroundColor: '#f9f9f9',
    borderRadius: 5,
    padding: 15,
    marginBottom: 10,
  },
  lessonTitle: {
    fontSize: 16,
  },
  backButton: {
    margin: 20,
    padding: 15,
    backgroundColor: '#007bff',
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
