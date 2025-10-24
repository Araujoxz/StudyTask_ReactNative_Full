import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TaskListScreen from '../screens/TaskListScreen';
import AddEditTaskScreen from '../screens/AddEditTaskScreen';
import TaskDetailScreen from '../screens/TaskDetailScreen';
import LoginScreen from '../screens/LoginScreen';
const Stack = createNativeStackNavigator();
export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Tasks" component={TaskListScreen} options={{ title: 'Minhas Tarefas' }} />
      <Stack.Screen name="AddEditTask" component={AddEditTaskScreen} options={{ title: 'Adicionar Tarefa' }} />
      <Stack.Screen name="TaskDetail" component={TaskDetailScreen} options={{ title: 'Detalhes' }} />
    </Stack.Navigator>
  );
}