import { View, Text, Image } from "react-native";
import React from "react";

const Post = ({data}) => {
  return (
    <View style={{ marginTop: 10 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <Image
          source={{
            uri: "https://plus.unsplash.com/premium_photo-1673866484792-c5a36a6c025e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D",
          }}
          style={{
            width: 40,
            height: 40,
            marginLeft: 5,
            borderRadius: 50,
            marginRight: 8,
          }}
        />

        <Text>{data.name}</Text>
      </View>

      <View style={{ flexDirection: "row" }}>
        <Image
          source={{
            uri: data.postImage,
          }}
          style={{ width: "100%", height: 300, paddingTop: 10 }}
        />
      </View>

      <View style={{ flexDirection: "row", margin: 10 }}>
        <Text style={{ fontWeight: "bold" }}>{data.postCaption}</Text>
      </View>
    </View>
  );
};

export default Post;
