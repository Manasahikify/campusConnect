import React, {useEffect, useState} from 'react'
import { supabase } from '../supabaseClient'
import { useParams, Link } from 'react-router-dom'

export default function Profile(){
  const { id } = useParams()
  const [profile, setProfile] = useState(null)
  const [projects, setProjects] = useState([])

  useEffect(()=>{ fetchProfile(); fetchProjects() },[id])

  async function fetchProfile(){
    const { data } = await supabase.from('profiles').select('*').eq('id', id).maybeSingle()
    setProfile(data)
  }
  async function fetchProjects(){
    const { data } = await supabase.from('projects').select('*').eq('owner', id).order('created_at',{ascending:false})
    setProjects(data || [])
  }

  return (
    <div>
      <h2>{profile?.full_name || 'Profile'}</h2>
      {profile?.bio && <p>{profile.bio}</p>}
      <h3>Projects</h3>
      <ul>
        {projects.map(p=> <li key={p.id}><Link to={`/project/${p.id}`}>{p.title}</Link></li>)}
      </ul>
    </div>
  )
}
