import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function TicketingScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.placeholder}>Ticket List (to be implemented)</Text>

      {/* Bottom fixed Create Ticket button */}
      <TouchableOpacity
        style={styles.createButton}
        onPress={() => navigation.navigate('CreateTicket')}
      >
        <Text style={styles.createButtonText}>+ Create Ticket</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  placeholder: { flex: 1, textAlign: 'center', marginTop: 100, color: '#999' },
  createButton: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    backgroundColor: '#0176D3',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 4,
  },
  createButtonText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
