import React from 'react'
import { Redirect, Stack } from 'expo-router'
import { useAuth } from '@/providers/AuthProvider'


const AuthScreen = () => {
  const {isAuthenticated} = useAuth()
  

  if(isAuthenticated){
    <Redirect href={"/(protected)/(tabs)"} />
  }

  return (
    <Stack>
        <Stack.Screen name='login' options={{title:"Login"}} />
        <Stack.Screen name='signup' options={{title:"Signup"}} />
    </Stack>
  )
}

export default AuthScreen