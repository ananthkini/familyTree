import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function PersonPicker({ people, onSelect, excludeId }) {
  return (
    <View style={styles.container}>
      {Object.values(people)
        .filter((p) => p.id !== excludeId)
        .map((person) => (
          <TouchableOpacity
            key={person.id}
            style={styles.item}
            onPress={() => onSelect(person.id)}
          >
            <Text style={styles.text}>{person.name}</Text>
          </TouchableOpacity>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  item: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#e5e7eb',
  },
  text: {
    fontSize: 16,
  },
});
