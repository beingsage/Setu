import "@/styles/globals.css"
import React from "react"
import { AuthProvider } from "@/context/auth"
import { Toaster } from "@/components/ui/toaster"

export const metadata = {
  title: "SecureGIG - Enterprise Panel",
  description: "Employer dashboard and worker management",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  )
}
