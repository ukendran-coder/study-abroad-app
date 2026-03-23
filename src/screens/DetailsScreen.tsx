import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';

const DetailsScreen = ({route}: any) => {
  const {university} = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{university.name}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Country:</Text>
          <Text style={styles.value}>{university.country}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Ranking:</Text>
          <Text style={styles.value}>{university.ranking}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Fees:</Text>
          <Text style={styles.value}>{university.fees}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Intake:</Text>
          <Text style={styles.value}>{university.intake}</Text>
        </View>

        <Text style={styles.descriptionTitle}>Description</Text>
        <Text style={styles.description}>
          {university.description}
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#222',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  label: {
    width: 90,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  value: {
    flex: 1,
    fontSize: 16,
    color: '#555',
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
    marginTop: 16,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
  },
});