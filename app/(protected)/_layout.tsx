import { useAuth } from "@/providers/AuthProvider";
import { Redirect, Stack } from "expo-router";


export default function ProtectedLayout(){

    const {user} = useAuth()
    if(!user){
        return <Redirect href={"/login"} />
    }

    
    return (
        <Stack initialRouteName="(tabs)" >
            <Stack.Screen name="(tabs)" options={{headerShown:false}} />
            <Stack.Screen name="(home)" options={{headerShown:false}} />
            <Stack.Screen name="new" options={{presentation:"modal",animation:"slide_from_bottom",title:"New Threads",headerTitleAlign:"center"}}/>
            <Stack.Screen name="editprofile" options={{
                title:"Edit Profile",
                presentation:"modal",
                animation:"flip"

            }} />

        </Stack>
    )
}