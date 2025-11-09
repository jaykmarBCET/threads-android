import { ActivityIndicator, FlatList, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { getPostByUserId } from "@/services/posts";
import PostListItem from "@/app/components/PostlistItem";
import ProfileHeader from "@/app/components/ProfileHeader";


getPostByUserId

export default function ProfileScreen() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.id) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getPostByUserId(user.id);
        setPosts(data || []);
      } catch (err: any) {
        setError(err.message || "Failed to load posts");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user?.id]);

  if (loading) return <ActivityIndicator />;
  if (error) return <Text className="text-white">Error: {error}</Text>;

  return (
    <View className="flex-1 justify-center">
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostListItem post={item} />}
        ListHeaderComponent={() => (
          <>
            <ProfileHeader />
            <Text className="text-white text-lg font-bold mt-4 m-2">
              Threads
            </Text>
          </>
        )}
      />
    </View>
  );
}
