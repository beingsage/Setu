"use client"

import React from "react"
import { SecureHeader } from "@/components/ui/secure-header"
import { EmployerSidebar } from "@/components/employer-sidebar"

export default function EmployerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <SecureHeader userRole="Employer" userName="Zomato India Pvt Ltd" />
      <EmployerSidebar />
      <main className="lg:pl-64 pt-4">
        <div className="px-4 md:px-6 pb-8">{children}</div>
      </main>
    </div>
  )
}
