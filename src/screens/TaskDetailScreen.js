import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Title, Paragraph, Button } from 'react-native-paper';
import { doc, getDoc, deleteDoc, updateDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
export default function TaskDetailScreen({ route, navigation }) {
  const taskId = route.params?.taskId;
  const [task, setTask] = useState(null);
  useEffect(() => { if (taskId) load(); }, [taskId]);
  const load = async () => {
    const ref = doc(db, 'tasks', taskId);
    const snap = await getDoc(ref);
    if (snap.exists()) setTask({ id: snap.id, ...snap.data() });
  };
  const remove = async () => {
    Alert.alert('Confirmar', 'Deseja excluir?', [
      { text: 'Cancelar' },
      { text: 'Excluir', style: 'destructive', onPress: async () => { await deleteDoc(doc(db, 'tasks', taskId)); navigation.goBack(); } }
    ]);
  };
  const toggle = async () => { await updateDoc(doc(db, 'tasks', taskId), { status: !task.status }); load(); };
  if (!task) return null;
  return (
    <View style={styles.container}>
      <Title>{task.titulo}</Title>
      <Paragraph>{task.descricao}</Paragraph>
      <Paragraph>Data: {task.data ? new Date(task.data.seconds * 1000).toLocaleDateString() : ''}</Paragraph>
      <Paragraph>Status: {task.status ? 'Concluída' : 'Pendente'}</Paragraph>
      <Button mode="contained" onPress={() => navigation.navigate('AddEditTask', { taskId: task.id })}>Editar</Button>
      <Button mode="outlined" onPress={toggle}>{task.status ? 'Marcar como Pendente' : 'Marcar como Concluída'}</Button>
      <Button mode="text" onPress={remove} textColor="#b00020">Excluir</Button>
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, padding: 16 } });