import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  const handle = (e)=>{
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('ha_users')||'[]')
    const found = users.find(u=>u.email===email && u.password===password)
    if(!found){ setErr('Invalid credentials'); return }
    localStorage.setItem('ha_current_user', JSON.stringify(found))
    navigate('/')
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      {err && <div className="p-2 mb-2 text-sm text-red-700 bg-red-100">{err}</div>}
      <form onSubmit={handle} className="flex flex-col gap-3">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="p-2 border rounded" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="p-2 border rounded" />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
      </form>
    </div>
  )
}