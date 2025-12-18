import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from "react-native";
import { useEffect, useState } from "react";
import useFamilyStore from "../store/familyStore";
import PersonPicker from "../components/PersonPicker";

export default function PersonDetailScreen({ route, navigation }) {
  const { personId } = route.params;

  const people = useFamilyStore((state) => state.people);
  const updatePersonName = useFamilyStore((state) => state.updatePersonName);
  const deletePerson = useFamilyStore((state) => state.deletePerson);
  const saveToStorage = useFamilyStore((state) => state.saveToStorage);

  const addParent = useFamilyStore((state) => state.addParent);
  const addChild = useFamilyStore((state) => state.addChild);
  const addSpouseSafe = useFamilyStore((state) => state.addSpouseSafe);

  // 🚫 NEVER read person.name here
  const person = people[personId];

  const [editing, setEditing] = useState(false);
  const [editedName, setEditedName] = useState("");

  const [mode, setMode] = useState(null);

  const handleRelationSelect = async (targetId) => {
    if (!targetId) return;

    if (mode === "parent") addParent(personId, targetId);
    if (mode === "child") addChild(personId, targetId);
    if (mode === "spouse") addSpouseSafe(personId, targetId);

    await saveToStorage();
    setMode(null);
  };

  // ✅ Sync local state AFTER person exists
  useEffect(() => {
    if (person?.name) {
      setEditedName(person.name);
    }
  }, [person?.name]);

  // ✅ HARD GUARD — nothing below runs if person is gone
  if (!person) {
    return (
      <View style={styles.center}>
        <Text>Person not found</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* NAME */}
      {editing ? (
        <TextInput
          style={styles.input}
          value={editedName}
          onChangeText={setEditedName}
        />
      ) : (
        <Text style={styles.name}>{person.name}</Text>
      )}

      {/* ACTIONS */}
      <View style={styles.actions}>
        <ActionButton
          label={editing ? "Save" : "Edit Name"}
          onPress={async () => {
            if (editing && editedName.trim()) {
              updatePersonName(personId, editedName.trim());
              await saveToStorage();
            }
            setEditing(!editing);
          }}
        />

        <ActionButton
          label="Delete"
          danger
          onPress={() =>
            Alert.alert(
              "Delete Person",
              "This will remove the person and all relations. Continue?",
              [
                { text: "Cancel" },
                {
                  text: "Delete",
                  style: "destructive",
                  onPress: async () => {
                    deletePerson(personId);
                    await saveToStorage();
                    navigation.goBack();
                  },
                },
              ]
            )
          }
        />
      </View>

      <View style={styles.actions}>
        <ActionButton label="Add Parent" onPress={() => setMode("parent")} />
        <ActionButton label="Add Child" onPress={() => setMode("child")} />
        <ActionButton label="Add Spouse" onPress={() => setMode("spouse")} />
      </View>

      {mode && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select {mode}</Text>
          <PersonPicker
            people={people}
            excludeId={personId}
            onSelect={handleRelationSelect}
          />
        </View>
      )}

      <Text>{person?.name || "Unnamed"}</Text>

      {/* RELATIONSHIPS */}
      <Section title="Parents" ids={person.relations.parents} people={people} />
      <Section
        title="Children"
        ids={person.relations.children}
        people={people}
      />
      <Section
        title="Spouse"
        ids={person.relations.spouse ? [person.relations.spouse] : []}
        people={people}
      />
    </ScrollView>
  );
}

/* ---------- HELPERS ---------- */

function Section({ title, ids, people }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {ids.length === 0 ? (
        <Text style={styles.empty}>None</Text>
      ) : (
        ids.map((id) => (
          <Text key={id} style={styles.item}>
            • {people[id]?.name || "Unknown"}
          </Text>
        ))
      )}
    </View>
  );
}

function ActionButton({ label, onPress, danger }) {
  return (
    <TouchableOpacity
      style={[styles.actionBtn, danger && { backgroundColor: "#dc2626" }]}
      onPress={onPress}
    >
      <Text style={styles.actionText}>{label}</Text>
    </TouchableOpacity>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  name: {
    fontSize: 26,
    fontWeight: "700",
  },
  input: {
    fontSize: 24,
    borderBottomWidth: 1,
    borderColor: "#d1d5db",
    marginBottom: 10,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 12,
  },
  actionBtn: {
    backgroundColor: "#4f46e5",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  actionText: {
    color: "#fff",
    fontSize: 14,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  item: {
    fontSize: 16,
    marginLeft: 8,
  },
  empty: {
    color: "#9ca3af",
    marginLeft: 8,
  },
});
