import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { Ionicons } from '@expo/vector-icons';
import { router, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';


const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter()
  const {isAuthenticated} = useAuth()

  const validate = () => {
    setError(null);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setError('Email is required.');
      return false;
    }
    if (!emailRegex.test(email.trim())) {
      setError('Enter a valid email address.');
      return false;
    }
    if (!password) {
      setError('Password is required.');
      return false;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return false;
    }
    return true;
  };

  const HandleSignin = async (e?: any) => {
    e?.preventDefault?.();
    if (!validate()) return;
    setLoading(true);
    try {
      
         const {data,error} = await supabase.auth.signInWithPassword({email:email,password:password})
         
         if(error){
            Alert.alert(error.message)
            return;
         }
         if(data){
          router.push("/(protected)/(tabs)/(home)")
         }
         

      setEmail('');
      setPassword('');
    } catch (err) {
      setError('Unable to sign in. Try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{
    if(isAuthenticated){
      router.push("/(protected)/(tabs)/(home)")
    }
  },[])

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 justify-center px-6 bg-gray-900"
    >
      <StatusBar barStyle="light-content" />

      <View className="mb-8">
        <Text className="text-3xl font-bold text-white">Welcome back</Text>
        <Text className="text-gray-400 mt-2">Sign in to continue to Threads</Text>
      </View>

      <View className="space-y-4">
        <View>
          <Text className="text-sm text-gray-400 mb-2">Email</Text>
          <View className="flex-row items-center bg-gray-800 rounded-2xl px-3">
            <Ionicons name="mail-outline" size={18} color="#9CA3AF" />
            <TextInput
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="you@example.com"
              placeholderTextColor="#9CA3AF"
              className="ml-3 py-3 flex-1 text-white"
              returnKeyType="next"
              onSubmitEditing={() => {}}
            />
          </View>
        </View>

        <View>
          <Text className="text-sm text-gray-400 mb-2">Password</Text>
          <View className="flex-row items-center bg-gray-800 rounded-2xl px-3">
            <Ionicons name="lock-closed-outline" size={18} color="#9CA3AF" />
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry={secure}
              placeholder="Password"
              placeholderTextColor="#9CA3AF"
              className="ml-3 py-3 flex-1 text-white"
              returnKeyType="done"
              onSubmitEditing={HandleSignin}
            />
            <TouchableOpacity onPress={() => setSecure((s) => !s)} className="p-2">
              <Ionicons name={secure ? 'eye-off' : 'eye'} size={18} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>

        {error ? <Text className="text-sm text-red-400 mt-1">{error}</Text> : null}

        <Pressable
          onPress={HandleSignin}
          className="bg-blue-500 rounded-2xl py-3 items-center justify-center mt-2"
          disabled={loading}
          accessibilityRole="button"
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-semibold">Sign in</Text>
          )}
        </Pressable>

        <Pressable
          onPress={() => Alert.alert('Reset password', 'Reset flow not implemented.')}
          className="items-center mt-3"
        >
          <Text className="text-sm text-gray-400">Forgot password?</Text>
        </Pressable>
      </View>

      <View className="mt-8 items-center">
        <Text className="text-sm text-gray-500">Don’t have an account?</Text>
        <Pressable
          onPress={() => router.push("/signup")}
          className="mt-3"
        >
          <Text className="text-blue-400 font-medium">Create account</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

export default LoginScreen