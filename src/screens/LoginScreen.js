import React, { useState, useRef } from 'react';
import { View, StyleSheet, Animated, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Title, Snackbar, Card, Text } from 'react-native-paper';
import { auth } from '../services/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { LinearGradient } from 'expo-linear-gradient';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }).start();
  }, []);

  const login = async () => {
    if (!email || !password) return setSnackbar('Preencha todos os campos!');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation.replace('Tasks');
    } catch (e) {
      try {
        await createUserWithEmailAndPassword(auth, email, password);
        navigation.replace('Tasks');
      } catch (err) {
        setSnackbar('Erro: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={['#6c63ff', '#89f7fe']}
        style={styles.gradient}
      />
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>📘 StudyTask</Title>
            <Text style={styles.subtitle}>Organize seus estudos de forma fácil</Text>

            <TextInput
              label="Email"
              mode="outlined"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
              left={<TextInput.Icon icon="email" />}
            />
            <TextInput
              label="Senha"
              mode="outlined"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              style={styles.input}
              left={<TextInput.Icon icon="lock" />}
            />

            <Button
              mode="contained"
              onPress={login}
              loading={loading}
              style={styles.button}
            >
              Entrar / Registrar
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
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    borderRadius: 20,
    paddingVertical: 10,
    backgroundColor: 'rgba(255,255,255,0.95)',
    elevation: 10,
  },
  title: {
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#6c63ff',
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
    fontSize: 14,
  },
  input: {
    marginBottom: 12,
  },
  button: {
    marginTop: 10,
    borderRadius: 12,
    backgroundColor: '#6c63ff',
    paddingVertical: 6,
  },
  snackbar: {
    backgroundColor: '#6c63ff',
  },
});
