import React, {useState} from 'react'
import { supabase } from '../supabaseClient'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

export default function CreateProject(){
  const { user } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({title:'', description:'', tags:''})

  async function onSubmit(e){
    e.preventDefault()
    if(!user){ alert('Login required'); return }
    const { data, error } = await supabase.from('projects').insert({title: form.title, description: form.description, owner: user.id}).select()
    if(error){ alert(error.message); return }
    const projectId = data[0].id
    const names = form.tags.split(',').map(s=>s.trim().toLowerCase()).filter(Boolean)
    for(const name of names){
      let { data: existing } = await supabase.from('interests').select('id').eq('name', name).limit(1)
      let interestId
      if(existing && existing.length) interestId = existing[0].id
      else{
        const res = await supabase.from('interests').insert({name}).select()
        interestId = res.data[0].id
      }
      await supabase.from('project_tags').insert({project_id: projectId, interest_id: interestId})
    }
    nav(`/project/${projectId}`)
  }

  return (
    <div>
      <h2>Create Project</h2>
      <form onSubmit={onSubmit} className="form">
        <input placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required/>
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} rows="6" required></textarea>
        <input placeholder="Tags (comma separated)" value={form.tags} onChange={e=>setForm({...form, tags:e.target.value})}/>
        <button type="submit">Create</button>
      </form>
    </div>
  )
}
