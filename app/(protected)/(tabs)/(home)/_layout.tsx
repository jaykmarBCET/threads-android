import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

const PostLayout = () => {
  return (
    <Stack>
      <Stack.Screen name='post/[id]' options={{title:"PostDetails"}}/>
      <Stack.Screen name='index' options={{title:"Home"}}/>
    </Stack>
  )
}

export default PostLayout