import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';

export default function App() {
  // Estados para armazenar os preços dos combustíveis
  const [precoGasolina, setPrecoGasolina] = useState('');
  const [precoAlcool, setPrecoAlcool] = useState('');
  const [resultado, setResultado] = useState('');

  // Função para calcular qual combustível compensa mais
  const calcularMelhorOpcao = () => {
    // Verifica se os campos estão preenchidos
    if (!precoGasolina || !precoAlcool) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos!');
      return;
    }

    // Converte os valores para números
    const gasolina = parseFloat(precoGasolina.replace(',', '.'));
    const alcool = parseFloat(precoAlcool.replace(',', '.'));

    // Regra: se álcool for menor que 70% do preço da gasolina, compensa álcool
    const proporcao = alcool / gasolina;
    
    if (proporcao < 0.7) {
      setResultado(`Compensa ÁLCOOL! 🌱\nO álcool está ${(proporcao * 100).toFixed(1)}% do preço da gasolina.`);
    } else {
      setResultado(`Compensa GASOLINA! ⛽\nO álcool está ${(proporcao * 100).toFixed(1)}% do preço da gasolina.`);
    }
  };

  // Função para limpar os campos
  const limparCampos = () => {
    setPrecoGasolina('');
    setPrecoAlcool('');
    setResultado('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🚗 Calculadora de Combustível</Text>
      <Text style={styles.subtitulo}>Descubra qual combustível compensa mais!</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Preço da Gasolina (R$):</Text>
        <TextInput
          style={styles.input}
          value={precoGasolina}
          onChangeText={setPrecoGasolina}
          placeholder="Ex: 5,89"
          keyboardType="decimal-pad"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Preço do Álcool (R$):</Text>
        <TextInput
          style={styles.input}
          value={precoAlcool}
          onChangeText={setPrecoAlcool}
          placeholder="Ex: 3,99"
          keyboardType="decimal-pad"
        />
      </View>

      <TouchableOpacity style={styles.botaoCalcular} onPress={calcularMelhorOpcao}>
        <Text style={styles.textoBotao}>CALCULAR</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoLimpar} onPress={limparCampos}>
        <Text style={styles.textoBotaoLimpar}>LIMPAR</Text>
      </TouchableOpacity>

      {resultado ? (
        <View style={styles.resultadoContainer}>
          <Text style={styles.resultado}>{resultado}</Text>
        </View>
      ) : null}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#2c3e50',
  },
  subtitulo: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    color: '#7f8c8d',
    fontStyle: 'italic',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#34495e',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#3498db',
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
    textAlign: 'center',
  },
  botaoCalcular: {
    backgroundColor: '#27ae60',
    borderRadius: 10,
    padding: 18,
    marginTop: 20,
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  botaoLimpar: {
    backgroundColor: '#e74c3c',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  textoBotao: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  textoBotaoLimpar: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resultadoContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginTop: 10,
    borderWidth: 2,
    borderColor: '#f39c12',
  },
  resultado: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50',
    lineHeight: 24,
  },
});
