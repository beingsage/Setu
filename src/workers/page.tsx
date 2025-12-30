"use client"

import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { Search, Filter, MapPin, Phone, Clock, CheckCircle, MoreHorizontal, Eye, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { StatusBadge } from "@/components/ui/status-badge"
import { TrustScore } from "@/components/ui/trust-score"

const myWorkersData = [
  {
    workerId: "NWIR-2024-001234",
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    trustScore: 92,
    status: "active" as const,
    role: "Delivery Partner",
    zone: "South Delhi",
    todayTasks: 12,
    completedTasks: 10,
    lastActive: new Date("2024-12-11T10:30:00"),
    currentLocation: "Saket, Delhi",
    isOnline: true,
  },
  {
    workerId: "NWIR-2024-005678",
    name: "Amit Sharma",
    phone: "+91 87654 32109",
    trustScore: 45,
    status: "suspended" as const,
    role: "Delivery Partner",
    zone: "West Delhi",
    todayTasks: 0,
    completedTasks: 0,
    lastActive: new Date("2024-12-08T14:20:00"),
    currentLocation: "Offline",
    isOnline: false,
  },
  {
    workerId: "NWIR-2024-009012",
    name: "Priya Singh",
    phone: "+91 76543 21098",
    trustScore: 78,
    status: "active" as const,
    role: "Senior Delivery Partner",
    zone: "Central Delhi",
    todayTasks: 15,
    completedTasks: 14,
    lastActive: new Date("2024-12-11T10:45:00"),
    currentLocation: "Connaught Place, Delhi",
    isOnline: true,
  },
  {
    workerId: "NWIR-2024-012345",
    name: "Mohammed Ali",
    phone: "+91 65432 10987",
    trustScore: 88,
    status: "active" as const,
    role: "Team Lead",
    zone: "North Delhi",
    todayTasks: 8,
    completedTasks: 8,
    lastActive: new Date("2024-12-11T09:15:00"),
    currentLocation: "Rohini, Delhi",
    isOnline: true,
  },
  {
    workerId: "NWIR-2024-015678",
    name: "Sunita Devi",
    phone: "+91 54321 09876",
    trustScore: 33,
    status: "investigation_pending" as const,
    role: "Delivery Partner",
    zone: "East Delhi",
    todayTasks: 0,
    completedTasks: 0,
    lastActive: new Date("2024-12-07T11:00:00"),
    currentLocation: "Offline",
    isOnline: false,
  },
]

export default function EmployerWorkersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const { toast } = useToast()

  const filteredWorkers = myWorkersData.filter((worker) => {
    const matchesSearch =
      worker.workerId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.phone.includes(searchQuery)

    const matchesStatus = statusFilter === "all" || worker.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const stats = {
    total: myWorkersData.length,
    online: myWorkersData.filter((w) => w.isOnline).length,
    active: myWorkersData.filter((w) => w.status === "active").length,
    flagged: myWorkersData.filter((w) => w.status !== "active").length,
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Workers</h1>
        <p className="text-sm text-muted-foreground font-mono">REAL-TIME WORKFORCE STATUS | {stats.total} WORKERS</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="glow-border">
          <CardContent className="pt-6">
            <p className="text-xs font-mono text-muted-foreground">TOTAL</p>
            <p className="text-2xl font-bold mt-1">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="glow-border">
          <CardContent className="pt-6">
            <p className="text-xs font-mono text-muted-foreground">ONLINE NOW</p>
            <p className="text-2xl font-bold text-success mt-1">{stats.online}</p>
          </CardContent>
        </Card>
        <Card className="glow-border">
          <CardContent className="pt-6">
            <p className="text-xs font-mono text-muted-foreground">ACTIVE</p>
            <p className="text-2xl font-bold text-primary mt-1">{stats.active}</p>
          </CardContent>
        </Card>
        <Card className="glow-border">
          <CardContent className="pt-6">
            <p className="text-xs font-mono text-muted-foreground">FLAGGED</p>
            <p className="text-2xl font-bold text-destructive mt-1">{stats.flagged}</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="glow-border">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by ID, Name, or Phone..."
                className="pl-10 bg-muted border-border"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[200px] bg-muted border-border">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="investigation_pending">Investigation</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Workers Table */}
      <Card className="glow-border">
        <CardHeader>
          <CardTitle className="text-base">Workforce Overview</CardTitle>
          <CardDescription className="font-mono text-xs">
            {filteredWorkers.length} workers | Real-time tracking enabled
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs font-mono">WORKER</TableHead>
                <TableHead className="text-xs font-mono">ROLE / ZONE</TableHead>
                <TableHead className="text-xs font-mono">TRUST</TableHead>
                <TableHead className="text-xs font-mono">STATUS</TableHead>
                <TableHead className="text-xs font-mono">TODAY&apos;S TASKS</TableHead>
                <TableHead className="text-xs font-mono">LOCATION</TableHead>
                <TableHead className="text-xs font-mono">ACTIONS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredWorkers.map((worker) => (
                <TableRow key={worker.workerId}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                          <span className="font-semibold text-sm">
                            {worker.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        {worker.isOnline && (
                          <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-success border-2 border-background" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{worker.name}</p>
                        <p className="text-xs text-muted-foreground font-mono">{worker.workerId}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">{worker.role}</p>
                      <p className="text-xs text-muted-foreground">{worker.zone}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <TrustScore score={worker.trustScore} size="sm" showLabel={false} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={worker.status} size="sm" />
                  </TableCell>
                  <TableCell>
                    {worker.status === "active" ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span className="text-sm font-mono">
                          {worker.completedTasks}/{worker.todayTasks}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {worker.isOnline ? (
                      <div className="flex items-center gap-1 text-sm">
                        <MapPin className="h-4 w-4 text-success" />
                        <span className="truncate max-w-[120px]">{worker.currentLocation}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>Last: {worker.lastActive.toLocaleDateString()}</span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => toast({ title: 'View profile', description: `${worker.name}` })}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast({ title: 'Contact', description: `Calling ${worker.phone}` })}>
                          <Phone className="h-4 w-4 mr-2" />
                          Contact Worker
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast({ title: 'Tracking', description: `${worker.workerId} location opened` })}>
                          <MapPin className="h-4 w-4 mr-2" />
                          Track Location
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive" onClick={() => toast({ title: 'Reported', description: `${worker.workerId} reported for review` })}>
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Report Issue
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
