import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/providers/AuthProvider'
import { router } from 'expo-router'

const CreatePostScreen = () => {
    const [text, setText] = useState("")
    const {user} = useAuth()
    const onSubmit = async()=>{
        if(!text)return;

       const {data,error} =  await supabase.from("post").insert({content:text,user_id:user?.id,parent_id:null})
       if(error){
        console.log(error)
        return
       }

       router.push("/(protected)/(tabs)")

    }


    return (
        <SafeAreaView edges={["bottom"]} className='p-4  flex-1'>
            <KeyboardAvoidingView 
            className='flex-1' 
            behavior={Platform.OS==="ios" ?"padding":"height"}
            keyboardVerticalOffset={Platform.OS==='ios'?60:0}
            >
                <Text className='text-white text-lg font-bold'>username</Text>
                <TextInput
                    value={text}
                    onChangeText={setText}
                    className='text-white text-l'
                    placeholderTextColor={"#9ca3af"}
                    multiline
                    placeholder='What have in your mind'
                    numberOfLines={4}
                />

                <View className='mt-auto'>
                    <Pressable
                        onPress={() => onSubmit()}
                        className='bg-white p-2 px-6 self-end rounded-full'
                    >
                        <Text className='text-black font-bold'>Post</Text>
                    </Pressable>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default CreatePostScreen