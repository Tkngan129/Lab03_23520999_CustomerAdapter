import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type User = {
  id: string;
  name: string;
  location: string;
};

type UserItemProps = {
  item: User;
  onPress: (item: User) => void;
};

const UserItemComponent = ({ item, onPress }: UserItemProps) => {
  return (
    <TouchableOpacity onPress={() => onPress(item)}>
      <View style={{ flexDirection: "row", padding: 15 }}>
        
        <View style={{
          width: 50,
          height: 50,
          borderRadius: 25,
          backgroundColor: "#F48FB1",
          justifyContent: "center",
          alignItems: "center",
          marginRight: 15
        }}>
          <Text style={{ color: "white" }}>
            {item.name.charAt(0)}
          </Text>
        </View>

        <View>
          <Text>{item.name}</Text>
          <Text>{item.location}</Text>
        </View>

      </View>
    </TouchableOpacity>
  );
};

const UserItem = React.memo(UserItemComponent);

export default UserItem;