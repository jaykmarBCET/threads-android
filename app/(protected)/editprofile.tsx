import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import React, { useState } from 'react';
import { useAuth } from '@/providers/AuthProvider';
import { updateProfile } from '@/services/profiles';
import ProfileHeader from '../components/ProfileHeader';

const EditProfile = () => {
  const [name, setName] = useState('');
  const [username, setUserName] = useState('');
  const [avatar, setAvatar] = useState('');
  const { user } = useAuth();

  const onSubmit = async () => {
    if (!user?.id) return Alert.alert('Error', 'User not found');

    try {
      await updateProfile(user.id, {
        full_name: name,
        username,
        avatar_url: avatar,
        id: user.id,
      });
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to update profile');
    }
  };

  return (
    <View className="flex-1 bg-black">
      <ProfileHeader />

      <View className="w-full gap-3 mt-10">
        <TextInput
          className="text-white border border-gray-800 mx-4 py-4 pl-3 italic rounded-md"
          placeholderTextColor="gray"
          placeholder="Change Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          className="text-white border border-gray-800 mx-4 py-4 pl-3 italic rounded-md"
          placeholderTextColor="gray"
          placeholder="Change Username"
          value={username}
          onChangeText={setUserName}
        />
        <TextInput
          className="text-white border border-gray-800 mx-4 py-4 pl-3 italic rounded-md"
          placeholderTextColor="gray"
          placeholder="Change Avatar URL"
          value={avatar}
          onChangeText={setAvatar}
        />
        
        <Pressable
          className="bg-blue-500 mx-4 py-4 rounded-md"
          onPress={onSubmit}
        >
          <Text className="text-white text-center font-semibold">Update</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default EditProfile;
