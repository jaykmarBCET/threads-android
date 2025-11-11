import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import PostListItem from '@/app/components/PostlistItem';
import { Link } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { Post } from '@/types/types';
import { fetchPosts } from '@/services/posts';

function HomeScreen() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  const getPost = async()=>{
    const data = await fetchPosts()
    setPosts(data)

  }

  useEffect(() => {
    getPost()
  }, [user]); // ✅ refetch when user changes

  return (
    <View className="flex-1">
      <FlatList
        data={posts}
        refreshing={loading}
        onRefresh={fetchPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PostListItem post={item} />}
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <Link href="/new" className="text-blue-500 p-4 text-center text-3xl">
            New Post
          </Link>
        )}
      />
    </View>
  );
}

export default HomeScreen;
