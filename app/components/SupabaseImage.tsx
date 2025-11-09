import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Text, View } from 'react-native';
import { supabase } from '@/lib/supabase';

const downloadImage = async (
  bucket: string,
  path: string,
  transform?: { width: number; height: number }
): Promise<string> => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .download(path, { transform });
  if (error) throw error;

  const fr = new FileReader();
  return await new Promise((resolve) => {
    fr.readAsDataURL(data);
    fr.onload = () => resolve(fr.result as string);
  });
};

export default function SupabaseImage({
  bucket,
  path,
  className,
  transform,
}: {
  bucket: string;
  path: string;
  className?: string;
  transform?: { width: number; height: number };
}) {
  const [uri, setUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        const imgUri = await downloadImage(bucket, path, transform);
        if (isMounted) setUri(imgUri);
      } catch (err: any) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [bucket, path, transform]);

  if (loading) return <ActivityIndicator />;
  if (error) return <Text style={{ color: 'white' }}>Error: {error}</Text>;

  return (
    <Image
      source={{ uri: uri || undefined }}
      className={`${className} bg-neutral-900`}
    />
  );
}
