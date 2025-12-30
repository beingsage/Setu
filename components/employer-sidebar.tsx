"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Users, FileText, UserPlus, MapPin, Bell, Settings, ScanLine, BarChart3, UploadCloud } from "lucide-react"

const navItems = [
  {
    title: "OVERVIEW",
    items: [
      { href: "/employer", label: "Dashboard", icon: LayoutDashboard }
    ],
  },
  {
    title: "WORKFORCE",
    items: [
      { href: "/employer/workers", label: "My Workers", icon: Users },
      { href: "/employer/onboard", label: "Onboard Worker", icon: UserPlus },
          { href: "/employer/bulk", label: "Bulk Onboard", icon: UploadCloud },
      { href: "/employer/contracts", label: "Contracts", icon: FileText },
    ],
  },
  {
    title: "OPERATIONS",
    items: [
        { href: "/employer/delivery-map", label: "Live Delivery Map", icon: MapPin },
      { href: "/verify", label: "Verify Worker", icon: ScanLine }
    ],
  }
]

export function EmployerSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:pt-16 border-r border-border bg-sidebar">
      <nav className="flex-1 overflow-y-auto py-6 px-4">
        {navItems.map((section) => (
          <div key={section.title} className="mb-6">
            <h3 className="px-3 mb-2 text-[10px] font-bold tracking-widest text-muted-foreground uppercase">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary border border-primary/20"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="p-4 border-t border-border">
        <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
          <p className="text-xs font-mono text-primary">EMPLOYER ID</p>
          <p className="text-sm font-bold font-mono mt-1">EMP-ZMT-2024-001</p>
        </div>
      </div>
    </aside>
  )
}
