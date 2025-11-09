import { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, FlatList } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { getPostById, getPostsReplies } from '@/services/posts';
import PostDetails from '@/app/components/PostDetails';
import PostListItem from '@/app/components/PostlistItem';
import PostReplyInput from '@/app/components/PostReplyInput';


export default function PostDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [post, setPost] = useState<any>(null);
  const [parent, setParent] = useState<any>(null);
  const [replies, setReplies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        setLoading(true);

        const fetchedPost = await getPostById(id);
        if (!isMounted) return;
        setPost(fetchedPost);

        // Load parent if exists
        if (fetchedPost?.parent_id) {
          const fetchedParent = await getPostById(fetchedPost.parent_id);
          if (isMounted) setParent(fetchedParent);
        }

        // Load replies
        const fetchedReplies = await getPostsReplies(id);
        if (isMounted) setReplies(fetchedReplies);
      } catch (err: any) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) return <ActivityIndicator />;
  if (error) return <Text className='text-white'>{error}</Text>;

  return (
    <View className='flex-1'>
      <FlatList
        data={replies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PostListItem post={item} />}
        ListHeaderComponent={
          <>
            {parent && <PostListItem post={parent} />}
            {post && <PostDetails post={post} />}
            <Text className='text-white text-lg font-bold p-4 border-b border-neutral-800'>
              Replies
            </Text>
          </>
        }
      />
      <PostReplyInput postId={id} />
    </View>
  );
}
