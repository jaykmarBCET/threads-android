import { supabase } from "@/lib/supabase";
import { User } from "@supabase/supabase-js"
import { createContext, useContext, useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";


type AuthContextType = {
    user:User|null;
    isAuthenticated:boolean
}

const AuthContext = createContext<AuthContextType>({
    user:null,
    isAuthenticated:false
})

export const useAuth = ()=>{
    const context =  useContext(AuthContext)
    if(!context){
        throw new Error("useAuth must be within an AuthProvider")
    }
    return context
}

export const AuthProvider = ({children}:{children:React.ReactNode})=>{

    const [user,setUser] = useState<User|null>(null)
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(()=>{
        supabase.auth.getSession().then(({data:{session}})=>{
            if(session){
                setUser(session.user)
                setIsAuthenticated(true)
            }
            setIsLoading(false)
        })

        const {data:{subscription}} = supabase.auth.onAuthStateChange((_event,session)=>{
            if(session){
                setUser(session.user)
                setIsAuthenticated(true)
            }else{
                setUser(null)
                setIsAuthenticated(false)
            }
        })

        return ()=>{
            subscription.unsubscribe()
        }
    },[])

    if(isLoading){
        return <View className="flex-1 items-center justify-center"> 
            <ActivityIndicator size={"large"} color={"#0000ff"}/>
        </View>
    }
    return <AuthContext.Provider value={{user,isAuthenticated}}>
        {children}
    </AuthContext.Provider>
}