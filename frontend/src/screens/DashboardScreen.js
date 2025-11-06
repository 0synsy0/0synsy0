import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, FlatList } from 'react-native';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

export default function DashboardScreen() {
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    const subscriber = firestore()
      .collection('incidents')
      .onSnapshot(querySnapshot => {
        const incidents = [];
        querySnapshot.forEach(documentSnapshot => {
          incidents.push({
            ...documentSnapshot.data(),
            key: documentSnapshot.id,
          });
        });
        setIncidents(incidents);
      });

    return () => subscriber();
  }, []);

  const handleAvailability = async (incidentId) => {
    try {
      const responderId = auth().currentUser.uid;
      // Note: Replace localhost with your actual backend IP address in a real app
      await fetch(`http://localhost:3000/incidents/${incidentId}/assign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ responderId }),
      });
      alert('Durumunuz güncellendi!');
    } catch (error) {
      console.error(error);
      alert('Bir hata oluştu.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acil Durumlar</Text>
      <FlatList
        data={incidents}
        renderItem={({ item }) => (
          <View style={styles.incidentItem}>
            <Text style={styles.incidentType}>{item.type}</Text>
            <Text>{item.description}</Text>
            <Text>Müdahale Edenler: {item.responders.join(', ')}</Text>
            <Button title="Müsaitim" onPress={() => handleAvailability(item.key)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  incidentItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  incidentType: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
