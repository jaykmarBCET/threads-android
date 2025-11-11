import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { Tables } from '@/types/database.types';
import { Link } from 'expo-router';
import SupabaseImage from './SupabaseImage';
import { useEffect, useState } from 'react';
import { fetchAllLikes, likePost } from '@/services/posts';
import { useAuth } from '@/providers/AuthProvider';

dayjs.extend(relativeTime);

type PostWithUser = Tables<'post'> & {
    user: Tables<'profiles'>;
    replies: { count: number }[];
};

export default function PostDetails({ post }: { post: PostWithUser }) {
    const [likes, setLikes] = useState<any[]>([])
    const { user } = useAuth()


    const getLikes = async () => {
        const response = await fetchAllLikes(post.id)
        setLikes(response)
    }
    useEffect(() => {
        getLikes()
    }, [])
    return (

        <Pressable className='p-4 border-b border-gray-800/70 gap-4'>
            {/* Author info */}
            <View className='flex-row items-center gap-3'>
                <SupabaseImage 
                    path={post.user.avatar_url!}
                    className='w-12 h-12 rounded-full'
                />
                <View>
                    <Text className='text-white font-bold'>{post.user.username}</Text>
                    <Text className='text-gray-500 text-xs'>
                        {dayjs(post.created_at).fromNow()}
                    </Text>
                </View>
            </View>

            {/* Post Content */}
            {!!post.content && (
                <Text className='text-white mt-2'>{post.content}</Text>
            )}



            {/* Interaction Buttons */}
            <View className='flex-row gap-4 mt-2'>
                <Pressable onPress={async() => {
                    await likePost(post.id,user?.id!)
                    await getLikes()
                }} className='flex-row items-center'>
                    <Ionicons  name={likes.some(like=>like.likeBy===user?.id)?"heart":'heart-outline'} size={20} color={likes.some(like=>like.likeBy===user?.id)?"#a34567":'#d1d5db'} />
                    <Text className='text-gray-300 ml-2'>{likes.length}</Text>
                </Pressable>

                <Pressable className='flex-row items-center'>
                    <Ionicons name='chatbubble-outline' size={20} color='#d1d5db' />
                    <Text className='text-gray-300 ml-2'>
                        {post?.replies?.[0]?.count || 0}
                    </Text>
                </Pressable>

                <Pressable className='flex-row items-center'>
                    <Ionicons name='repeat-outline' size={20} color='#d1d5db' />
                    <Text className='text-gray-300 ml-2'>0</Text>
                </Pressable>

                <Pressable>
                    <Ionicons name='paper-plane-outline' size={20} color='#d1d5db' />
                </Pressable>
            </View>
        </Pressable>

    );
}
