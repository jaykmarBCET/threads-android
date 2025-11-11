import { View, Text, Pressable, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { fetchAllLikes, getAllPostByLike } from '@/services/posts'
import { useAuth } from '@/providers/AuthProvider'
import PostListItem from '@/app/components/PostlistItem'
import { Link } from 'expo-router'

const NotificationScreen = () => {
  const {user} = useAuth()
  const [posts,setPosts] = useState<any[]>([])
  const [loading, setIsLoading] = useState(false)


  const getAllPost = async()=>{
    setIsLoading(true)
    const data = await getAllPostByLike(user?.id!)
    setIsLoading(false)
    if(!data)return
    
    setPosts(data)
  }

  useEffect(()=>{
    getAllPost()
  },[])
  return (
      <View className="flex-1">
        <FlatList
          data={posts}
          refreshing={loading}
          onRefresh={getAllPost}
          keyExtractor={(item) => item.post.id.toString()}
          renderItem={({ item }) => <PostListItem post={item.post} />}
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

export default NotificationScreen