import React, {useEffect, useState} from 'react'
import { supabase } from '../supabaseClient'
import { Link } from 'react-router-dom'

export default function Home(){
  const [projects, setProjects] = useState([])
  useEffect(()=>{
    fetchProjects()
  },[])
  async function fetchProjects(){
    let { data, error } = await supabase
      .from('projects')
      .select('id,title,description,created_at,owner ( id, email ) , project_tags ( interest_id )')
      .order('created_at', {ascending: false})
    if(error) console.error(error)
    setProjects(data || [])
  }
  return (
    <div>
      <h1>Projects</h1>
      <div className="list">
        {projects.map(p=>(
          <div key={p.id} className="card">
            <h3><Link to={`/project/${p.id}`}>{p.title}</Link></h3>
            <p>{p.description.slice(0,200)}{p.description.length>200 && '...'}</p>
            <small>By {p.owner?.email || 'Unknown'} • {new Date(p.created_at).toLocaleDateString()}</small>
          </div>
        ))}
      </div>
    </div>
  )
}
