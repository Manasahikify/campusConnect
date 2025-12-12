import React, {useState} from 'react'
import { supabase } from '../supabaseClient'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [form, setForm] = useState({email:'', password:'', name:'', interests:''})
  const nav = useNavigate()
  async function onSubmit(e){
    e.preventDefault()
    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password
    })
    if(error){ alert(error.message); return }
    // create profile
    await supabase.from('profiles').upsert({id: data.user.id, full_name: form.name})
    // store interests
    const names = form.interests.split(',').map(s=>s.trim().toLowerCase()).filter(Boolean)
    for(const name of names){
      const { data: existing } = await supabase.from('interests').select('id').eq('name', name).limit(1)
      let interestId
      if(existing && existing.length) interestId = existing[0].id
      else{
        const res = await supabase.from('interests').insert({name}).select()
        interestId = res.data[0].id
      }
      await supabase.from('user_interests').insert({user_id: data.user.id, interest_id: interestId}).maybeSingle()
    }
    alert('Registered. Check your email to confirm if required. Then log in.')
    nav('/login')
  }
  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={onSubmit} className="form">
        <input placeholder="Full name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required/>
        <input placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/>
        <input placeholder="Interests (comma separated)" value={form.interests} onChange={e=>setForm({...form, interests:e.target.value})} />
        <button type="submit">Register</button>
      </form>
    </div>
  )
}
