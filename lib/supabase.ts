import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'
import { AppState } from 'react-native'

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_PROJECT_URL!
const supabasePublishableKey = process.env.EXPO_PUBLIC_SUPABASE_SECRET_KEY!

if(!supabaseUrl || !supabasePublishableKey){
    console.log("Missing supabase api key")
}

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})

AppState.addEventListener("change",(state)=>{
    if(state==='active'){
        supabase.auth.startAutoRefresh()
    }else{
        supabase.auth.stopAutoRefresh()
    }
})
