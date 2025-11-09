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
