import { View, Text, Image, ScrollView, FlatList, Button } from "react-native";
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Post from "../components/Post";

const page = () => {
  const posts = [
    {
      id: 1,
      name: "Abinsonsuresh",
      postImage:
        "https://plus.unsplash.com/premium_photo-1755895180436-1acb3275ab96?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5fHx8ZW58MHx8fHx8",
      postCaption: "At shimla mall road",
      Profilepic:
        "https://images.unsplash.com/photo-1755542366797-b3f036b11310?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      name: "John Abraham",
      postImage:
        "https://plus.unsplash.com/premium_photo-1755895180436-1acb3275ab96?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5fHx8ZW58MHx8fHx8",
      postCaption: "At manali mall road",
      Profilepic:
        "https://images.unsplash.com/photo-1755542366797-b3f036b11310?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      name: "Varun Dhawan",
      postImage:
        "https://plus.unsplash.com/premium_photo-1755895180436-1acb3275ab96?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5fHx8ZW58MHx8fHx8",
      postCaption: "At Kasol",
      Profilepic:
        "https://images.unsplash.com/photo-1755542366797-b3f036b11310?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];


  return (
    <View>
      <Header />

      <Button title="Click Me" onPress={setDataFn} />

      <Text>{data2}</Text>

      <View>
        <ScrollView>
          <FlatList
            data={posts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <Post data={item} />}
          />
        </ScrollView>
      </View>
    </View>
  );
};

export default page;
