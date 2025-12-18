import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Text,
} from "react-native";
import Svg from "react-native-svg";
import { useEffect, useState, useRef } from "react";
import useFamilyStore from "../store/familyStore";
import PersonNode from "../components/PersonNode";
import RelationshipLine from "../components/RelationshipLine";
import { generatePositions } from "../utils/layoutTree";
import PanView from "../components/PanView";
import { exportFamilyTree } from "../utils/exportTree";
import ViewShot from "react-native-view-shot";
import * as Sharing from "expo-sharing";

export default function TreeScreen({ navigation }) {
  const { width, height } = Dimensions.get("window");
  const people = useFamilyStore((state) => state.people);
  const addPerson = useFamilyStore((state) => state.addPerson);
  const addParentChild = useFamilyStore((state) => state.addParentChild);
  const loadFromStorage = useFamilyStore((state) => state.loadFromStorage);

  const [initialized, setInitialized] = useState(false);

  const treeRef = useRef(null);

  const [zoom, setZoom] = useState(1);

  const zoomIn = () => setZoom((z) => Math.min(z + 0.2, 2));
  const zoomOut = () => setZoom((z) => Math.max(z - 0.2, 0.5));
  const resetZoom = () => setZoom(1);

  useEffect(() => {
    loadFromStorage();
  }, []);

  useEffect(() => {
    if (!initialized && Object.keys(people).length === 0) {
      addPerson({ id: "1", name: "Grandfather" });
      addPerson({ id: "2", name: "Father" });
      addPerson({ id: "3", name: "Child" });

      addParentChild("1", "2");
      addParentChild("2", "3");

      setInitialized(true);
    }
  }, [people]);

  const personArray = Object.values(people);

  const positions = generatePositions(people, width);

  const exportAsImage = async () => {
    try {
      const uri = await treeRef.current.capture();
      await Sharing.shareAsync(uri, {
        mimeType: "image/png",
        dialogTitle: "Export Family Tree Image",
      });
    } catch (e) {
      console.error("Image export failed", e);
    }
  };

  function ZoomButton({ label, onPress }) {
    return (
      <TouchableOpacity style={styles.zoomBtn} onPress={onPress}>
        <Text style={styles.zoomText}>{label}</Text>
      </TouchableOpacity>
    );
  }

  if (Object.keys(people).length === 0) {
    return (
      <Text style={{ textAlign: "center", marginTop: 50 }}>
        No family members yet
      </Text>
    );
  }

  return (
    <View style={styles.container}>
      <ViewShot ref={treeRef} options={{ format: "png", quality: 1 }}>
        <PanView scale={zoom}>
          <Svg width={width} height={1000}>
            {/* Relationship lines */}
            {personArray.map((person) =>
              person.relations.parents.map((parentId) => {
                if (!positions[parentId]) return null;

                return (
                  <RelationshipLine
                    key={`${parentId}-${person.id}`}
                    fromX={positions[parentId].x}
                    fromY={positions[parentId].y + 28}
                    toX={positions[person.id].x}
                    toY={positions[person.id].y - 28}
                  />
                );
              })
            )}

            {/* Person nodes */}
            {personArray.map((person) => (
              <PersonNode
                key={person.id}
                x={positions[person.id].x}
                y={positions[person.id].y}
                person={person}
                onPress={() =>
                  navigation.navigate("PersonDetail", { personId: person.id })
                }
              />
            ))}
          </Svg>
        </PanView>
      </ViewShot>
      {/* ➕ Add Person Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("AddPerson")}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.exportBtn}
        onPress={() => exportFamilyTree(people)}
      >
        <Text style={styles.exportText}>Export</Text>
      </TouchableOpacity>

      <View style={styles.zoomControls}>
        <ZoomButton label="＋" onPress={zoomIn} />
        <ZoomButton label="－" onPress={zoomOut} />
        <ZoomButton label="⟳" onPress={resetZoom} />
      </View>

      {/* <TouchableOpacity style={styles.exportBtn} onPress={exportAsImage}>
        <Text style={styles.exportText}>Export Image</Text>
      </TouchableOpacity> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 50,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#4f46e5",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
  fabText: {
    color: "#fff",
    fontSize: 28,
    lineHeight: 30,
  },
  exportBtn: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "#111827",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  exportText: {
    color: "#fff",
    fontSize: 14,
  },
  exportBtn: {
    position: "absolute",
    top: 20,
    right: 20,
    backgroundColor: "#111827",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    zIndex: 10,
  },
  exportText: {
    color: "#fff",
    fontSize: 14,
  },
  zoomControls: {
    position: "absolute",
    bottom: 130,
    right: 20,
    backgroundColor: "#111827",
    borderRadius: 12,
    padding: 6,
    gap: 6,
  },
  zoomBtn: {
    backgroundColor: "#1f2937",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  zoomText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
