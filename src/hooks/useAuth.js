import { useEffect, useState, createContext, useContext } from 'react'
import { supabase } from '../supabaseClient'

const AuthContext = createContext()

export function AuthProvider({children}){
  const auth = useProvideAuth()
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  return useContext(AuthContext) || { user: null, signOut: ()=>{} }
}

function useProvideAuth(){
  const [user, setUser] = useState(null)

  useEffect(()=>{
    const session = supabase.auth.getSession().then(r=> {
      if(r.data?.session) setUser(r.data.session.user)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    return () => listener?.subscription?.unsubscribe?.()
  },[])

  const signOut = async ()=>{
    await supabase.auth.signOut()
    setUser(null)
  }

  return { user, signOut }
}
