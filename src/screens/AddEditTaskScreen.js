import React, { useState } from 'react';
import { View, StyleSheet, Animated, Platform, KeyboardAvoidingView } from 'react-native';
import { TextInput, Button, Appbar, Snackbar, Card, Text } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { db } from '../services/firebase';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';
import { LinearGradient } from 'expo-linear-gradient';

export default function AddEditTaskScreen({ route, navigation }) {
  const { task } = route.params || {};
  const [titulo, setTitulo] = useState(task ? task.titulo : '');
  const [descricao, setDescricao] = useState(task ? task.descricao : '');
  const [data, setData] = useState(task ? new Date(task.data) : new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [snackbar, setSnackbar] = useState('');
  const fadeAnim = new Animated.Value(0);

  React.useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }).start();
  }, []);

  const handleSave = async () => {
    if (!titulo.trim()) return setSnackbar('Preencha o título da tarefa!');
    try {
      if (task) {
        const ref = doc(db, 'tasks', task.id);
        await updateDoc(ref, { titulo, descricao, data });
        setSnackbar('Tarefa atualizada com sucesso!');
      } else {
        await addDoc(collection(db, 'tasks'), { titulo, descricao, data, status: false });
        setSnackbar('Tarefa adicionada com sucesso!');
      }
      navigation.goBack();
    } catch (e) {
      setSnackbar('Erro ao salvar tarefa.');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <LinearGradient colors={['#6c63ff', '#89f7fe']} style={StyleSheet.absoluteFillObject} />
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <Appbar.Header style={styles.appbar}>
          <Appbar.BackAction onPress={() => navigation.goBack()} />
          <Appbar.Content title={task ? 'Editar Tarefa' : 'Adicionar Tarefa'} />
        </Appbar.Header>

        <Card style={styles.card}>
          <Card.Content>
            <TextInput
              label="Título"
              mode="outlined"
              value={titulo}
              onChangeText={setTitulo}
              style={styles.input}
              left={<TextInput.Icon icon="note-edit" />}
            />

            <TextInput
              label="Descrição"
              mode="outlined"
              value={descricao}
              onChangeText={setDescricao}
              style={styles.input}
              multiline
              left={<TextInput.Icon icon="text" />}
            />

            <Button
              mode="outlined"
              onPress={() => setShowPicker(true)}
              textColor="#6c63ff"
              style={styles.dateButton}
            >
              Selecionar Data: {data.toLocaleDateString()}
            </Button>

            {showPicker && (
              <DateTimePicker
                value={data}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowPicker(false);
                  if (selectedDate) setData(selectedDate);
                }}
              />
            )}

            <Button
              mode="contained"
              onPress={handleSave}
              style={styles.saveButton}
              buttonColor="#6c63ff"
            >
              Salvar
            </Button>
          </Card.Content>
        </Card>

        <Snackbar
          visible={!!snackbar}
          onDismiss={() => setSnackbar('')}
          duration={3000}
          style={styles.snackbar}
        >
          {snackbar}
        </Snackbar>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  appbar: {
    backgroundColor: 'transparent',
    elevation: 0,
    marginTop: 10,
  },
  card: {
    borderRadius: 20,
    padding: 10,
    backgroundColor: 'rgba(255,255,255,0.95)',
    elevation: 10,
  },
  input: {
    marginBottom: 12,
  },
  dateButton: {
    marginVertical: 8,
    borderRadius: 12,
    borderColor: '#6c63ff',
  },
  saveButton: {
    marginTop: 15,
    borderRadius: 12,
    paddingVertical: 6,
  },
  snackbar: {
    backgroundColor: '#6c63ff',
  },
});
