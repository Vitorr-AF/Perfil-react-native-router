import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
export default function Sobre() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>ℹ️ Sobre</Text>
      <Text style={styles.descricao}>3ESPG - 2026</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 16 }}>
  
  {/* Quadrado 1 */}
  <View style={{ flex: 1, height: 100, backgroundColor: '#E83D84', margin: 4, borderRadius: 8, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ color: 'white', fontWeight: 'bold' }}>Python</Text>
  </View>

  {/* Quadrado 2 */}
  <View style={{ flex: 1, height: 100, backgroundColor: '#E83D84', margin: 4, borderRadius: 8, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ color: 'white', fontWeight: 'bold' }}>C#</Text>
  </View>

  {/* Quadrado 3 */}
  <View style={{ flex: 1, height: 100, backgroundColor: '#E83D84', margin: 4, borderRadius: 8, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ color: 'white', fontWeight: 'bold' }}>Esp32</Text>
  </View>

</View>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.voltar}>← Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container:  { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  titulo:     { fontSize: 28, fontWeight: 'bold', marginBottom: 12 },
  descricao:  { fontSize: 16, color: '#555', marginBottom: 24 },
  voltar:     { fontSize: 16, color: '#E83D84', fontWeight: '600' },
});