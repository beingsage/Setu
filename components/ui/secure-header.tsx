import React from "react"
import Image from "next/image"
import { Input } from "./input"

export function SecureHeader({ userRole = "", userName = "" }: any) {
  return (
    <header className="w-full py-3 px-4" style={{ background: 'linear-gradient(90deg, rgba(2,6,23,0.95), rgba(6,10,20,0.92))', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-gradient-to-r from-cyan-500 to-emerald-400 p-2 inline-flex items-center justify-center">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 12h18M12 3v18" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div>
            <div className="text-sm font-semibold">SecureGIG</div>
            <div className="text-xs muted">{userRole}</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <Input placeholder="Search..." className="w-64" />
          </div>
          <div className="flex items-center gap-2">
            <div className="text-sm muted mr-2">{userName}</div>
            <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center text-xs">{userName ? userName[0]?.toUpperCase() : 'U'}</div>
          </div>
        </div>
      </div>
    </header>
  )
}
