import { useAuth } from '@/providers/AuthProvider';
import { fetchAllLikes, likePost } from '@/services/posts';
import type { Post } from '@/types/types';
import { Feather,FontAwesome } from '@expo/vector-icons';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, Pressable, Share, Text, View } from 'react-native';

dayjs.extend(relativeTime);

const { width } = Dimensions.get('window');

export default function PostListItem({ post }: { post: Post }) {

  const { user } = useAuth()
  const [likeCount, setLikeCount] = useState<any[]>()

  const replyCount = post.replies ? post.replies.length : 0

  const repostCount = (post as any).reposts ? (post as any).reposts.length || 0 : 0;

  const timeLabel = post.createdAt ? dayjs(post.createdAt).fromNow() : '';

  const handleShare = async () => {
    try {
      await Share.share({ message: post.content });
    } catch (error) {
      console.error(error);
    }
  };
  const fetchLikes = async () => {
    const likes = await fetchAllLikes(post.id)
    setLikeCount(likes)
  }


  const openPost = () => router.push(`/(protected)/(tabs)/(home)/post/${post.id}`);

  useEffect(() => {
    fetchLikes()
  }, [])

  return (
    <Pressable
      onPress={openPost}
      android_ripple={{ color: 'rgba(0,0,0,0.04)' }}
      className="px-3 py-2"
      accessibilityRole="button"
    >
      <View className="bg-gray-900 rounded-2xl p-4 shadow-md border border-gray-800">
        <View className="flex-row gap-3">
          <Image
            source={{ uri: post.user?.image || 'https://i.pravatar.cc/150?img=3' }}
            className="w-12 h-12 rounded-full"
          />

          <View className="flex-1">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Text className="font-semibold text-gray-50 mr-2">{post?.user?.name ?? 'Unknown'}</Text>
                <Text className="text-gray-100 mr-2 text-sm">@{post.user?.username ?? 'user'}</Text>
                <Text className="text-gray-100 text-sm">· {timeLabel}</Text>
              </View>
            </View>

            <Text className="text-gray-200 mt-2 leading-6 text-[15px]">
              {post.content}
            </Text>

            <View className="flex-row items-center justify-between mt-3">
              <View className="flex-row items-center space-x-6">
                <Pressable className="flex-row items-center rounded-full p-2">
                  <Feather name="message-circle" size={18} color="#9CA3AF" />
                  <Text className="text-gray-400 ml-2 text-sm">{replyCount || ''}</Text>
                </Pressable>

                <Pressable className="flex-row items-center rounded-full p-2">
                  <Feather name="repeat" size={18} color="#9CA3AF" />
                  <Text className="text-gray-400 ml-2 text-sm">{repostCount || ''}</Text>
                </Pressable>

                <Pressable
                  onPress={async () => {
                    await likePost(post.id, user?.id!);
                    fetchLikes();
                  }}
                  className="flex-row items-center rounded-full p-2"
                >
                  <FontAwesome
                    name="heart"
                    size={18}
                    color={
                      likeCount?.some((like: any) => like.likeBy === user?.id)
                        ? "#a34567"
                        : "#9CA3AF"
                    }
                  />
                  <Text className="text-gray-400 ml-2 text-sm">
                    {likeCount?.length || ""}
                  </Text>
                </Pressable>


                <Pressable className="flex-row items-center rounded-full p-2" onPress={handleShare}>
                  <Feather name="share" size={18} color="#9CA3AF" />
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
