import { View, TextInput } from 'react-native';
import { AntDesign,Feather,Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useAuth } from '@/providers/AuthProvider';

import { router } from 'expo-router';
import { createPost } from '@/services/posts';

export default function PostReplyInput({ postId }: { postId: string }) {
  const [text, setText] = useState('');

  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false)

  const createPostHandle = async()=>{
    if(!text)return;
    setIsLoading(true)
    const data = await createPost({content:text,parent_id:postId,user_id:user?.id})
    console.log(data)
    setText("")
    setIsLoading(false)


  }

  return (
    <View className='p-4 pt-0'>
      <View className='flex-row items-center gap-2 bg-neutral-800 shadow-md  p-4 rounded-xl'>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder='Add to thread...'
          className='flex-1 text-white'
          multiline
        />
        <Feather
          onPress={() => createPostHandle()}
          disabled={isLoading || text.length === 0}
          name='plus'
          size={24}
          color={text.length === 0 ? 'gray' : 'gainsboro'}
        />
      </View>
    </View>
  );
}