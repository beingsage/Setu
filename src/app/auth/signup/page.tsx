"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "../../../context/auth"

export default function SignupPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<"employer" | "worker">("employer")
  const [company, setCompany] = useState("")
  const [error, setError] = useState<string | null>(null)
  const { signup } = useAuth()
  const router = useRouter()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || !password || !name) return setError("Please fill required fields")
    const res: any = await signup({ name, email, password, role, company })
    if (res?.ok) router.push("/employer")
    else setError(res?.message || "Account already exists for that email")
  }

  return (
    <main className="container py-16">
      <div className="max-w-md mx-auto app-card">
        <h2 className="text-2xl font-bold mb-2">Sign Up</h2>
        <p className="muted text-sm mb-4">Create an account as Employer or Worker (demo)</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm">Full Name</label>
            <input 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="app-input mt-1" 
            />
          </div>
          <div>
            <label className="block text-sm">Email</label>
            <input 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="app-input mt-1" 
            />
          </div>
          <div>
            <label className="block text-sm">Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="app-input mt-1" 
            />
          </div>
          <div>
            <label className="block text-sm">Role</label>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value as any)} 
              className="app-input mt-1"
            >
              <option value="employer">Employer</option>
              <option value="worker">Worker</option>
            </select>
          </div>
          {role === "employer" && (
            <div>
              <label className="block text-sm">Company</label>
              <input 
                value={company} 
                onChange={(e) => setCompany(e.target.value)} 
                className="app-input mt-1" 
              />
            </div>
          )}

          {error && <div className="text-sm text-red-400">{error}</div>}
          <div className="flex justify-between items-center">
            <button className="btn btn-primary">Create account</button>
          </div>
        </form>
      </div>
    </main>
  )
}
