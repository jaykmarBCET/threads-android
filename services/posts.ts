import { supabase } from "@/lib/supabase";
import { TablesInsert } from "@/types/database.types";

type PostInput = TablesInsert<"post">;


export const fetchPosts = async () => {
  const { data } = await supabase
    .from("post")
    .select("*, user:profiles(*), replies:post!parent_id(count)")
    .order("created_at", { ascending: false })
    .throwOnError();


  return data;
};


export const createPost = async (newPost: PostInput) => {
  const { data } = await supabase
    .from("post")
    .insert(newPost)
    .select("*")
    .throwOnError();

  return data;
};


export const getPostById = async (id: string) => {
  const { data } = await supabase
    .from("post")
    .select("*, user:profiles(*), replies:post!parent_id(count)")
    .eq("id", id)
    .single()
    .throwOnError();

  return data;
};


export const getPostByUserId = async (id: string) => {
  const { data } = await supabase
    .from("post")
    .select("*, user:profiles(*), replies:post!parent_id(count)")
    .eq("user_id", id)
    .order("created_at", { ascending: false })
    .throwOnError();

  return data;
};


export const getPostsReplies = async (id: string) => {
  const { data } = await supabase
    .from("post")
    .select("*, user:profiles(*), replies:post!parent_id(count)")
    .eq("parent_id", id)
    .order("created_at", { ascending: true })
    .throwOnError();



  return data;
};



const alreadyLike = async (postId: string, userId: string): Promise<boolean> => {
  const { data, error } = await supabase
    .from('likes')
    .select('*')
    .eq('postId', postId)
    .eq('likeBy', userId)
    .maybeSingle(); // safer than .single()

  if (error || !data) return false;
  return true;
};

export const likePost = async (postId: string, userId: string) => {
  const isAlready = await alreadyLike(postId, userId);

  if (isAlready) {
    // Unlike
    await supabase.from('likes').delete().eq('postId', postId).eq('likeBy', userId);

    return 'unliked';
  }

  // Like
  const { error } = await supabase.from('likes').insert({ postId, likeBy: userId });
  if (error) throw error;

  return 'liked';
};

export const fetchAllLikes = async (postId: string) => {
  const { data, error } = await supabase.from('likes').select('*').eq('postId', postId);
  if (error) return [];
  return data;
};


export const getAllPostByLike = async (userId: string) => {
  const { data, error } = await supabase
  .from('likes')
  .select(`
    post:postId (
      *,
      user:profiles (
        id,
        username,
        name,
        image
      )
    )
  `)
  .eq('likeBy', userId);
  if(error)return;

  return data
  
}
export const searchPost = async (query: string) => {
  const { data, error } = await supabase
    .from("post")
    .select(`
      *,
      user:profiles (
        id,
        username,
        name,
        image
      )
    `)
    .ilike("content", `%${query}%`);

  if (error) {
    console.error("Search error:", error);
    return [];
  }

  return data;
};
