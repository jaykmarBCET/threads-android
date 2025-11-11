
import { Image } from 'react-native';




export default function SupabaseImage({
  path,
  className,

}: {
  path: string;
  className?: string;
}) {


  return (
    <Image
      source={{ uri: path }}
      alt=''
      className={`${className} bg-neutral-900`}
    />

  );
}
