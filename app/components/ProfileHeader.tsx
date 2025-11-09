import { View, Text, ActivityIndicator, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
import { getProfileById } from "@/services/profiles";
import { useAuth } from "@/providers/AuthProvider";
import { Link } from "expo-router";
import SupabaseImage from "./SupabaseImage";

export default function ProfileHeader() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;

    const fetchProfile = async () => {
      try {
        setLoading(true);
        const data = await getProfileById(user.id);
        setProfile(data);
      } catch (err: any) {
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user?.id]);

  if (loading) return <ActivityIndicator />;

  return (
    <View className="p-4 gap-4">
      <View className="flex-row items-center justify-between gap-2">
        <View className="gap-1">
          <Text className="text-white text-2xl font-bold">
            {profile?.full_name&&profile.full_name}
          </Text>
          <Text className="text-neutral-200 text-lg">{profile?.username&&profile?.username}</Text>
        </View>

        <SupabaseImage
          bucket="avatars"
          path={profile?.avatar_url&&profile?.avatar_url}
          className="w-20 h-20 rounded-full"
          transform={{ width: 80, height: 80 }}
        />
      </View>

      <Text className="text-neutral-200 leading-snug">{profile?.bio}</Text>

      <View className="flex-row gap-2">
        
          <Pressable className="flex-1 py-2 rounded-lg border-2 border-neutral-800">
            <Text className="text-center text-neutral-200">Edit Profile</Text>
          </Pressable>
        

        <Pressable className="flex-1 py-2 rounded-lg border-2 border-neutral-800">
          <Text className="text-center text-neutral-200">Share Profile</Text>
        </Pressable>
      </View>
    </View>
  );
}
