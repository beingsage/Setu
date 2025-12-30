"use client"

import { useAuth } from "@/context/auth"
import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function EmployerSettings() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) router.push("/auth/login")
  }, [user, router])

  if (!user) return <div className="container py-16">Redirecting to login...</div>

  return (
    <main className="container py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold">Company Settings</h1>
        <p className="text-slate-300 mt-2">Manage company profile, billing, and access control.</p>

        <section className="mt-8">
          <div className="bg-slate-800 p-4 rounded">Settings placeholder — build out forms as needed</div>
        </section>
      </div>
    </main>
  )
}
