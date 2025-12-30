"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "../../../context/auth"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const { login } = useAuth()
  const router = useRouter()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const res: any = await login(email, password)
    if (res?.ok) router.push("/employer")
    else setError(res?.message || "Invalid credentials. You can sign up first.")
  }

  return (
    <main className="container py-16">
      <div className="max-w-md mx-auto app-card">
        <h2 className="text-2xl font-bold mb-2">Login</h2>
        <p className="muted text-sm mb-4">Use an existing account or sign up.</p>
        <form onSubmit={onSubmit} className="space-y-4">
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
          {error && <div className="text-sm text-red-400">{error}</div>}
          <div className="flex justify-between items-center">
            <button className="btn btn-primary">Log in</button>
          </div>
        </form>
      </div>
    </main>
  )
}
