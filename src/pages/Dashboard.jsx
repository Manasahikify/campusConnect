import React, {useEffect, useState} from 'react'
import { supabase } from '../supabaseClient'
import { useAuth } from '../hooks/useAuth'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  const { user } = useAuth()
  const [myProjects, setMyProjects] = useState([])
  const [matched, setMatched] = useState([])

  useEffect(()=>{
    if(!user) return
    fetchMyProjects()
    fetchMatched()
  },[user])

  async function fetchMyProjects(){
    const { data } = await supabase.from('projects').select('*').eq('owner', user.id).order('created_at',{ascending:false})
    setMyProjects(data || [])
  }

  async function fetchMatched(){
    // fetch user's interests
    const { data: ints } = await supabase.from('user_interests').select('interest_id').eq('user_id', user.id)
    const ids = (ints || []).map(i=>i.interest_id)
    if(ids.length===0){ setMatched([]); return }
    // find projects that have any of these tags and not owned by user
    const { data } = await supabase.rpc('projects_by_interest', {interest_ids: ids})
    // fallback simple query if rpc not available
    if(data) setMatched(data)
    else {
      // optimistic: get recent projects
      const res = await supabase.from('projects').select('*').neq('owner', user.id).order('created_at',{ascending:false}).limit(10)
      setMatched(res.data || [])
    }
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <h3>Your Projects</h3>
      <ul>
        {myProjects.map(p=><li key={p.id}><Link to={`/project/${p.id}`}>{p.title}</Link></li>)}
      </ul>
      <h3>Matched Projects</h3>
      <ul>
        {matched.map(p=><li key={p.id}><Link to={`/project/${p.id}`}>{p.title}</Link></li>)}
      </ul>
    </div>
  )
}
