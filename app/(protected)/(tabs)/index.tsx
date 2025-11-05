import React from 'react';
import { FlatList, Text, View } from 'react-native';
import PostListItem from '../../components/PostlistItem';
import { dummyPosts } from '../../dummyData';
import { Link } from 'expo-router';

function HomeScreen() {
  return (
    <View className="flex-1 ">
      <FlatList
        data={dummyPosts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostListItem post={item} />}
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={()=>
          <>
             <Link href={"/new"} className='text-blue-500 p-4  text-center text-3xl'>New Post</Link>
             <Link href={"/login"} className='text-blue-500 p-4  text-center text-xl'>Login</Link>
          </>
      }
      />
    </View>
  );
}

export default HomeScreen;