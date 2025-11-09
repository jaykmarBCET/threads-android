import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import PostListItem from '@/app/components/PostlistItem';
import { Link } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { Post } from '@/types/types';

function HomeScreen() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchPosts = async () => {
    if (!user) return;
    setLoading(true);

    const { data, error } = await supabase
      .from('post')
      .select(`
        *
      `)
      .order('created_at', { ascending: false }); // ✅ optional sorting

    setLoading(false);

    if (error) {
      console.log('Error fetching posts:', error.message);
      return;
    }

    setPosts(data || []);
  };

  useEffect(() => {
    fetchPosts();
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
