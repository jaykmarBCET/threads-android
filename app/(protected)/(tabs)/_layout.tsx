import { Redirect, Tabs } from "expo-router";
import { Text } from "react-native";
import { Ionicons, Feather,FontAwesome } from '@expo/vector-icons'
import { useAuth } from "@/providers/AuthProvider";
import { useEffect } from "react";



export default function RootLayout() {

    const {isAuthenticated} = useAuth()

    if(!isAuthenticated){
        <Redirect href={"/login"} />
    }

    return (
        <Tabs initialRouteName="index" screenOptions={
            {
                tabBarShowLabel: false,
                headerTitleAlign: "center",
                headerStyle:
                    { height: 90 },
                
            }
        }>
            <Tabs.Screen name="index"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color, size }) => <Feather size={size} color={color} name="home" />,
                    
                }}
            />
            <Tabs.Screen name="search"
                options={{
                    title: "Search",
                    tabBarIcon: ({ color, size }) => <Ionicons size={size} color={color} name="search" />
                }}
            />
            <Tabs.Screen name="notification"
                options={{
                    title: "Notification",
                    tabBarIcon: ({ color, size }) => <Feather color={color} size={size} name="heart" />
                }}
            />
            <Tabs.Screen name="profile"
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color, size }) => <Feather color={color} size={size} name="user" />
                }}
            />
        </Tabs>
    )
}