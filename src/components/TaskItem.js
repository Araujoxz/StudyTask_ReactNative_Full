import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Checkbox } from 'react-native-paper';
export default function TaskItem({ task, onPress, onToggleComplete }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.left}>
        <Checkbox status={task.status ? 'checked' : 'unchecked'} onPress={onToggleComplete} />
      </View>
      <View style={styles.mid}>
        <Text style={[styles.title, task.status && styles.completed]} numberOfLines={1}>{task.titulo}</Text>
        <Text style={styles.date}>{task.data ? new Date(task.data.seconds * 1000).toLocaleDateString() : ''}</Text>
      </View>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  left: { justifyContent: 'center' },
  mid: { flex: 1, justifyContent: 'center' },
  title: { fontSize: 16 },
  completed: { textDecorationLine: 'line-through', color: '#888' },
  date: { fontSize: 12, color: '#666' }
});