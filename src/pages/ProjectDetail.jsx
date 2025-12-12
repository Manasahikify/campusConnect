import React, {useEffect, useState} from 'react'
import { supabase } from '../supabaseClient'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function ProjectDetail(){
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [comments, setComments] = useState([])
  const [text, setText] = useState('')
  const { user } = useAuth()

  useEffect(()=>{ fetchProject(); fetchComments() },[id])

  async function fetchProject(){
    const { data } = await supabase.from('projects').select('*, owner:owner (id,email), project_tags ( interest_id )').eq('id', id).single()
    setProject(data)
  }
  async function fetchComments(){
    const { data } = await supabase.from('discussions').select('*, user: user_id ( id, email )').eq('project_id', id).order('created_at',{ascending:true})
    setComments(data || [])
  }
  async function postComment(e){
    e.preventDefault()
    if(!user){ alert('Login required'); return }
    await supabase.from('discussions').insert({project_id: id, user_id: user.id, content: text})
    setText('')
    fetchComments()
  }

  if(!project) return <div>Loading...</div>
  return (
    <div>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <p><strong>Tags:</strong> {project.project_tags?.map(t=>t.interest_id).join(', ')}</p>
      <hr/>
      <h3>Discussion</h3>
      {comments.map(c=>(
        <div key={c.id} className="comment">
          <strong>{c.user?.email || 'User'}</strong> <small>{new Date(c.created_at).toLocaleString()}</small>
          <p>{c.content}</p>
        </div>
      ))}
      <form onSubmit={postComment} className="form">
        <textarea value={text} onChange={e=>setText(e.target.value)} rows="3" required/>
        <button type="submit">Post</button>
      </form>
    </div>
  )
}
