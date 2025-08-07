import React, {useState} from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, StatusBar } from 'react-native';

interface Contato {
  nome : string;
  email : string;
  telefone : string;
}
class ContatoServico {
  fetcher = new ContatoFetcher();
  salvar(contato : Contato) {
    console.log('Camada serviço: salvar()');
    console.log(`Camada Serviço : salvando email: $(contato.email)`);
    this.fetcher.salvarAPI(contato);
  };
}

class ContatoFetcher{
  salvarAPI(contato : Contato) {
    console.log('Camada fetcher: salvarAPI()');
    console.log(`Camada Serviço : salvando email: $(contato.email)`);
  }
}

const useContatoControl = () => {
  const servico = new ContatoServico();

  const [email, setEmail] = useState<string>('');
  const salvar = () => {
    const contato : Contato = {nome: '', email, telefone: ''};
    console.log('Camada control: salvar()');
    servico.salvar(contato);
  }
  return {
    email,
    setEmail,
    salvar,
  };
}


const ContatoView = () => {
  const {email, setEmail, salvar} = useContatoControl();
  return (
    <View style={styles.formContainer}>
      <Text style={styles.label}>email</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu email"
        value={email}
        onChangeText={setEmail}
      />
      <TouchableOpacity style={styles.button} onPress={salvar}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
};

export default function App() {
  return (
    <View style={styles.container}>
      <ContatoView />
      <StatusBar barStyle="light-content" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18181b', // fundo preto
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  formContainer: {
    backgroundColor: '#232136',
    borderRadius: 18,
    padding: 32,
    alignItems: 'center',
    width: 320,
    shadowColor: '#a78bfa',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
  },
  label: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#a78bfa', // roxo claro
    marginBottom: 14,
    letterSpacing: 1,
  },
  input: {
    width: 260,
    height: 44,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#a78bfa', // roxo claro
    paddingHorizontal: 14,
    fontSize: 16,
    marginBottom: 22,
    backgroundColor: '#27272a', // cinza escuro
    color: '#fff',
  },
  button: {
    backgroundColor: '#a78bfa', // roxo claro
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 36,
    alignItems: 'center',
  },
  buttonText: {
    color: '#18181b', // preto
    fontWeight: 'bold',
    fontSize: 18,
    letterSpacing: 1,
  },
});