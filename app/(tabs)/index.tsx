import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

// Data giống bên Android
const users = [
  { id: "1", name: "Kim Ngan", location: "Vung Tau" },
  { id: "2", name: "Minh Phuong", location: "Ho Chi Minh" },
  { id: "3", name: "Thao Vy", location: "Vinh Long" }
];

export default function App() {

  // render từng item (giống Adapter)
  const renderItem = ({ item }: { item: { id: string; name: string; location: string } }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => alert(item.name)}
    >
      {/* Avatar */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {item.name.charAt(0)}
        </Text>
      </View>

      {/* Info */}
      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>
          from {item.location}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>

      {/* Header */}
      <Text style={styles.header}>
        Custom Adapter
      </Text>

      {/* List */}
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFEAF2",
    paddingTop: 50
  },

  header: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "#FFB6C1",
    color: "white",
    padding: 20
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF5F8",
    marginHorizontal: 10,
    marginVertical: 6,
    padding: 15,
    borderRadius: 15
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#F48FB1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15
  },

  avatarText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333"
  },

  location: {
    fontSize: 13,
    color: "#888"
  }
});