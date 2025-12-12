import React, {useState} from 'react'
import { supabase } from '../supabaseClient'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [form, setForm] = useState({email:'', password:''})
  const nav = useNavigate()
  async function onSubmit(e){
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({email: form.email, password: form.password})
    if(error){ alert(error.message); return }
    nav('/dashboard')
  }
  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={onSubmit} className="form">
        <input placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
