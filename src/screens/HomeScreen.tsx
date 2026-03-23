import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const HomeScreen = ({navigation}: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Study Abroad App</Text>
      <Text style={styles.subHeading}>Find your dream university</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Explore Universities</Text>
        <Text style={styles.cardText}>
          Browse top universities from different countries.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('UniversityList')}>
          <Text style={styles.buttonText}>View Universities</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Why use this app?</Text>
        <Text style={styles.infoText}>• Search universities easily</Text>
        <Text style={styles.infoText}>• View simple details</Text>
        <Text style={styles.infoText}>• Beginner friendly UI</Text>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 20,
    justifyContent: 'center',
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#222',
    textAlign: 'center',
  },
  subHeading: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#222',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 15,
    color: '#666',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#2D6CDF',
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
  infoBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 15,
    color: '#555',
    marginBottom: 6,
  },
});