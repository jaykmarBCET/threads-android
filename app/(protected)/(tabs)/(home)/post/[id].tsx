import { View, Text, Image, FlatList, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'expo-router/build/hooks';
import { supabase } from '@/lib/supabase';
import { Post, User } from '@/types/types';
import PostListItem from '@/app/components/PostlistItem';

const PostDetailsScreen = () => {
  const id = useSearchParams().get('id');
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchPostDetails = async () => {
    if (!id) return;
    setLoading(true);

    const { data, error } = await supabase
      .from('post')
      .select(`
        *,
        profiles (
          id,
          name,
          image,
          username
        )
      `)
      .eq('id', id)
      .single();

    setLoading(false);

    if (error) {
      console.log('Error fetching post details:', error.message);
      return;
    }

    setPost(data as unknown as Post);
  };

  useEffect(() => {
    fetchPostDetails();
  }, [id]);

  if (loading || !post) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text className="text-white mt-2">Loading Post...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 p-4">
      {/* Author Info */}
      <View className="flex-row items-center mb-4">
        {post.user?.image && (
          <Image
            source={{ uri: post.user.image }}
            className="w-10 h-10 rounded-full mr-3"
          />
        )}
        <View>
          <Text className="text-white font-semibold">{post.user?.name}</Text>
          <Text className="text-gray-400">@{post.user?.username}</Text>
        </View>
      </View>

      {/* Main Post Content */}
      <Text className="text-white text-lg mb-2">{post.content}</Text>
      <Text className="text-gray-400 text-sm mb-4">
        Posted on {new Date(post.createdAt).toLocaleString()}
      </Text>

      {/* Replies Section */}
      <View className="border-t border-gray-700 mt-4 pt-4">
        <Text className="text-white font-semibold mb-2">Replies</Text>

        {post.replies && post.replies.length > 0 ? (
          <FlatList
            data={post.replies}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => <PostListItem post={item} />}
          />
        ) : (
          <Text className="text-gray-500">No replies yet.</Text>
        )}
      </View>
    </View>
  );
};

export default PostDetailsScreen;
