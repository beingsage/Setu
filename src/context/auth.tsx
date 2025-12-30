"use client"

import React, { createContext, useContext, useEffect, useState } from "react"

type User = {
  id: string
  name: string
  email: string
  role?: "employer" | "worker"
}

type AuthContext = {
  user: User | null
  login: (email: string, password: string) => Promise<{ ok: boolean; message?: string }>
  signup: (payload: any) => Promise<{ ok: boolean; message?: string }>
  logout: () => void
}

const ctx = createContext<AuthContext | undefined>(undefined)

function useLocalStorage(key: string) {
  const get = () => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  }
  const set = (val: any) => localStorage.setItem(key, JSON.stringify(val))
  return { get, set }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const sessionStore = useLocalStorage("sg_session")

  useEffect(() => {
    const s = sessionStore.get()
    if (s?.user) setUser(s.user)
  }, [])

  async function login(email: string, password: string) {
    // Call server API for authentication
    try {
      const rsp = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      const json = await rsp.json()
      if (!rsp.ok) return { ok: false, message: json?.error || 'login failed' }
      setUser(json.user || null)
      sessionStore.set({ user: json.user })
      return { ok: true }
    } catch (e) {
      return { ok: false, message: 'network error' }
    }
  }

  async function signup(payload: any) {
    // Call server API to create user
    try {
      const rsp = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      })
      const json = await rsp.json()
      if (!rsp.ok) return { ok: false, message: json?.error || 'signup failed' }
      setUser(json.user)
      sessionStore.set({ user: json.user })
      return { ok: true }
    } catch (e) {
      return { ok: false, message: 'network error' }
    }
  }

  function logout() {
    setUser(null)
    sessionStore.set(null)
  }

  return <ctx.Provider value={{ user, login, signup, logout }}>{children}</ctx.Provider>
}

export function useAuth() {
  const c = useContext(ctx)
  if (!c) throw new Error("useAuth must be used within AuthProvider")
  return c
}
