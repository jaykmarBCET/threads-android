import { View, FlatList, TextInput } from "react-native";
import React, { useEffect, useState } from "react";
import { searchPost } from "@/services/posts";
import PostListItem from "@/app/components/PostlistItem";

const SearchScreen = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [text, setText] = useState<string>("");

  console.log(posts[0])

  const getPost = async (query: string) => {
    const data = await searchPost(query);
    setPosts(data);
  };

  useEffect(() => {
    getPost(""); // load all initially or empty
  }, []);

  return (
    <View className="flex-1 bg-black p-4">
      <TextInput
        placeholder="Search posts..."
        placeholderTextColor="gray"
        onChangeText={(val) => {
          setText(val);
          getPost(val);
        }}
        value={text}
        className="border border-gray-800 mx-2 py-5  rounded-md pl-5"
      />

      <FlatList
        data={posts}
        keyExtractor={(item: any) => item.id}
        renderItem={({ item }) => <PostListItem post={item} />}
      />
    </View>
  );
};

export default SearchScreen;
