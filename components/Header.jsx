import { View, Text, Image } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

const Header = () => {
  return (
    <View
      style={{
        marginTop: 50,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Image
        source={{
          uri: "https://www.pngplay.com/wp-content/uploads/12/Instagram-Logo-No-Background.png",
        }}
        style={{ width: 100, height: 40, marginLeft:5 }}
      />

      <View style={{flexDirection:"row", gap:8, marginRight:10}} >
        <Ionicons name="notifications" size={24} color="black" />
        <Ionicons name="chatbox-ellipses" size={24} color="black" />
      </View>
    </View>
  );
};

export default Header;
