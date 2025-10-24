import React, { useEffect, useState, useRef } from 'react';
import { View, FlatList, StyleSheet, Animated, LinearGradient } from 'react-native';
import { FAB, Appbar, Snackbar, Card, Text, Avatar, useTheme } from 'react-native-paper';
import TaskItem from '../components/TaskItem';
import { collection, query, onSnapshot, doc, updateDoc, orderBy } from 'firebase/firestore';
import { db } from '../services/firebase';
import { signOut, getAuth } from 'firebase/auth';
import { LinearGradient as ExpoGradient } from 'expo-linear-gradient';

export default function TaskListScreen({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const [snackbar, setSnackbar] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const { colors } = useTheme();

  const auth = getAuth();
  const user = auth.currentUser;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }).start();
    const q = query(collection(db, 'tasks'), orderBy('data', 'asc'));
    const unsub = onSnapshot(q, (snapshot) => {
      const arr = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTasks(arr);
    });
    return () => unsub();
  }, []);

  const handleToggle = async (task) => {
    try {
      const ref = doc(db, 'tasks', task.id);
      await updateDoc(ref, { status: !task.status });
      setSnackbar('✅ Tarefa atualizada!');
    } catch (e) {
      setSnackbar('❌ Erro ao atualizar tarefa.');
    }
  };

  const logout = async () => {
    await signOut(auth);
    navigation.replace('Login');
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* 🔹 Gradiente de fundo */}
      <ExpoGradient colors={['#6c63ff', '#89f7fe']} style={StyleSheet.absoluteFill} />

      {/* 🔹 Cabeçalho */}
      <Appbar.Header style={styles.appbar}>
        <Avatar.Text
          size={38}
          label={user?.email ? user.email[0].toUpperCase() : 'U'}
          style={styles.avatar}
        />
        <Appbar.Content
          title="Minhas Tarefas"
          subtitle={user?.email || 'Usuário'}
          titleStyle={styles.appTitle}
          subtitleStyle={styles.appSubtitle}
        />
        <Appbar.Action icon="logout" onPress={logout} color="#fff" />
      </Appbar.Header>

      {/* 🔹 Lista */}
      {tasks.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Text style={styles.emptyText}>✨ Nenhuma tarefa ainda. Adicione uma nova!</Text>
            </Card.Content>
          </Card>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
              onToggleComplete={() => handleToggle(item)}
            />
          )}
          contentContainerStyle={{ paddingBottom: 90 }}
        />
      )}

      {/* 🔹 Botão flutuante com animação */}
      <Animated.View style={{ transform: [{ scale: fadeAnim }] }}>
        <FAB
          style={styles.fab}
          icon="plus"
          onPress={() => navigation.navigate('AddEditTask')}
          color="#fff"
        />
      </Animated.View>

      {/* 🔹 Snackbar */}
      <Snackbar
        visible={!!snackbar}
        onDismiss={() => setSnackbar('')}
        duration={2000}
        style={styles.snackbar}
      >
        {snackbar}
      </Snackbar>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f8',
  },
  appbar: {
    backgroundColor: 'transparent',
    elevation: 0,
    marginTop: 20,
  },
  appTitle: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 20,
  },
  appSubtitle: {
    color: '#e0e0e0',
    fontSize: 13,
  },
  avatar: {
    backgroundColor: '#fff',
    marginLeft: 10,
    marginRight: 10,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 25,
    backgroundColor: '#6c63ff',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyCard: {
    width: '80%',
    padding: 25,
    borderRadius: 25,
    backgroundColor: '#ffffffaa',
    elevation: 5,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  snackbar: {
    backgroundColor: '#6c63ff',
  },
});
