import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SignUp(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  const handle = (e)=>{
    e.preventDefault()
    if(!name || !email || !password){ setErr('All fields required'); return }
    const users = JSON.parse(localStorage.getItem('ha_users')||'[]')
    if(users.find(u=>u.email===email)){ setErr('User already exists'); return }
    users.push({ name, email, password })
    localStorage.setItem('ha_users', JSON.stringify(users))
    navigate('/login')
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Sign Up</h2>
      {err && <div className="p-2 mb-2 text-sm text-red-700 bg-red-100">{err}</div>}
      <form onSubmit={handle} className="flex flex-col gap-3">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="p-2 border rounded" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="p-2 border rounded" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="p-2 border rounded" />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Create account</button>
      </form>
    </div>
  )
}