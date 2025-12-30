"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth"
import { useToast } from "@/hooks/use-toast"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const { login } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const res = await login(email, password)
    if (res.ok) {
      toast({ title: 'Logged in', description: `Welcome back!` })
      router.push("/employer")
    } else {
      setError(res.message || "Invalid credentials. You can sign up first.")
      toast({ title: 'Login failed', description: res.message || 'Invalid credentials' })
    }
  }

  return (
    <main className="container py-16">
      <div className="max-w-md mx-auto bg-slate-800 rounded-md p-6">
        <h2 className="text-2xl font-bold mb-2">Login</h2>
        <p className="text-slate-300 text-sm mb-4">Use an existing account or sign up.</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mt-1 p-2 rounded bg-slate-900" />
          </div>
          <div>
            <label className="block text-sm">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full mt-1 p-2 rounded bg-slate-900" />
          </div>
          {error && <div className="text-sm text-red-400">{error}</div>}
          <div className="flex justify-between items-center">
            <button className="bg-blue-600 hover:bg-blue-700 py-2 px-4 rounded">Log in</button>
          </div>
        </form>
      </div>
    </main>
  )
}
