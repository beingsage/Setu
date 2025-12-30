"use client"

import { useAuth } from "@/context/auth"
import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function EmployerIndex() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) router.push("/auth/login")
  }, [user, router])

  if (!user) return <div className="container py-16">Redirecting to login...</div>

  return (
    <main className="container py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
        <p className="text-slate-300 mt-2">Role: {user.role || "employer"}</p>

        <section className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-slate-800 p-4 rounded">Dashboard (mock) • View workers, contracts, tasks</div>
          <div className="bg-slate-800 p-4 rounded">Onboard new workers • Start background checks</div>
        </section>
      </div>
    </main>
  )
}
