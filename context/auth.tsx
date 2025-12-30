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
  login: (email: string, password: string) => Promise<boolean>
  signup: (payload: any) => Promise<boolean>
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
  const usersStore = useLocalStorage("sg_users")
  const sessionStore = useLocalStorage("sg_session")

  useEffect(() => {
    const s = sessionStore.get()
    if (s?.user) setUser(s.user)
  }, [])

  async function login(email: string, password: string) {
    const users = usersStore.get() || []
    const found = users.find((u: any) => u.email === email && u.password === password)
    if (found) {
      setUser(found)
      sessionStore.set({ user: found })
      return true
    }
    return false
  }

  async function signup(payload: any) {
    const users = usersStore.get() || []
    const exists = users.some((u: any) => u.email === payload.email)
    if (exists) return false
    const id = `U-${Date.now()}`
    const newUser = { id, ...payload }
    users.push(newUser)
    usersStore.set(users)
    setUser(newUser)
    sessionStore.set({ user: newUser })
    return true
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
