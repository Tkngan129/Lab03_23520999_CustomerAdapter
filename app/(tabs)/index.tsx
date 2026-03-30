import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import UserItem from "../UserItem";

const users = [
  { id: "1", name: "Kim Ngan", location: "Vung Tau" },
  { id: "2", name: "Minh Phuong", location: "Ho Chi Minh" },
  { id: "3", name: "Thao Vy", location: "Vinh Long" }
];

export default function App() {

  const handlePress = (item: any) => {
    alert(item.name);
  };

  return (
    <View style={{ flex: 1 }}>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}

        // 👉 giống ViewHolder
        renderItem={({ item }) => (
          <UserItem item={item} onPress={handlePress} />
        )}

        // 🔥 tối ưu thêm
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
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