import type { Post } from '@/types/types';
import { Feather } from '@expo/vector-icons';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { router } from 'expo-router';
import React from 'react';
import { Dimensions, Image, Pressable, Share, Text, View } from 'react-native';

dayjs.extend(relativeTime);

const { width } = Dimensions.get('window');

export default function PostListItem({ post }: { post: Post }) {
  const user = post.user as { name?: string; username?: string; image?: string } | undefined;
  const media = Array.isArray((post as any).media) ? (post as any).media : [];
  const replyCount = Array.isArray(post.replies) ? post.replies.length : 0;
  const likeCount = Array.isArray((post as any).likes) ? post.asany.likes.length : 0;
  const repostCount = (post as any).reposts ? (post as any).reposts.length || 0 : 0;

  const singleImageWidth = Math.min(width - 120, 520);
  const gridImageSize = Math.min((width - 152) / 2, 180);
  const timeLabel = post.createdAt ? dayjs(post.createdAt).fromNow() : '';

  const handleShare = async () => {
    try {
      await Share.share({ message: post.content });
    } catch (error) {
      console.error(error);
    }
  };

  const openPost = () => router.push(`/(protected)/(tabs)/(home)/post/${post.id}`);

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
            source={{ uri: user?.image || 'https://i.pravatar.cc/150?img=1' }}
            className="w-12 h-12 rounded-full"
          />

          <View className="flex-1">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Text className="font-semibold text-gray-50 mr-2">{user?.name ?? 'Unknown'}</Text>
                <Text className="text-gray-100 mr-2 text-sm">@{user?.username ?? 'user'}</Text>
                <Text className="text-gray-100 text-sm">· {timeLabel}</Text>
              </View>
            </View>

            <Text className="text-gray-200 mt-2 leading-6 text-[15px]">
              {post.content}
            </Text>

            {media.length > 0 && (
              <View className="mt-3">
                {media.length === 1 ? (
                  <Image
                    source={{ uri: media[0] }}
                    className="rounded-xl bg-gray-100"
                    style={{ width: singleImageWidth, height: singleImageWidth * 0.56 }}
                  />
                ) : (
                  <View className="flex-row flex-wrap -mx-1">
                    {media.slice(0, 4).map((uri: string, i: number) => (
                      <Image
                        key={`${post.id}-m-${i}`}
                        source={{ uri }}
                        className="rounded-lg m-1 bg-gray-100"
                        style={{ width: gridImageSize, height: gridImageSize }}
                      />
                    ))}
                  </View>
                )}
              </View>
            )}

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

                <Pressable className="flex-row items-center rounded-full p-2">
                  <Feather name="heart" size={18} color="#9CA3AF" />
                  <Text className="text-gray-400 ml-2 text-sm">{likeCount || ''}</Text>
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
