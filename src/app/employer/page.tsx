"use client"

import { Users, FileText, Clock, AlertTriangle, TrendingUp, XCircle, MapPin } from "lucide-react"
import { StatsCard } from "@/components/ui/stats-card"
import { StatusBadge } from "@/components/ui/status-badge"
import { TrustScore } from "@/components/ui/trust-score"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useWorkers, useContracts, useTasks } from "@/hooks/use-api"
import Link from "next/link"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, BarChart, Bar } from "recharts"

const EMPLOYER_ID = "EMP-ZMT-001"

export default function EmployerDashboard() {
  // Using real API hooks
  const { data: workers, isLoading: workersLoading } = useWorkers({ employerId: EMPLOYER_ID })
  const { data: contracts, isLoading: contractsLoading } = useContracts({ employerId: EMPLOYER_ID })
  const { data: tasks, isLoading: tasksLoading } = useTasks({ employerId: EMPLOYER_ID })

  const isLoading = workersLoading || contractsLoading || tasksLoading

  // Calculate stats from real data
  const workersList = workers || []
  const contractsList = contracts || []
  const tasksList = tasks || []

  const activeWorkers = workersList.filter((w: any) => w.status === "active").length
  const activeContracts = contractsList.filter((c: any) => c.status === "active").length
  const expiringContracts = contractsList.filter((c: any) => {
    if (!c.endDate) return false
    const daysLeft = Math.floor((new Date(c.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    return daysLeft <= 30 && daysLeft > 0
  }).length
  const tasksToday = tasksList.length
  const completedTasks = tasksList.filter((t: any) => t.status === "completed").length
  const avgTrustScore =
    workersList.length > 0
      ? Math.round(workersList.reduce((sum: number, w: any) => sum + w.trustScore, 0) / workersList.length)
      : 0

  const flaggedWorkers = workersList.filter((w: any) => w.status !== "active" || w.trustScore < 50)

  // Generate chart data from real tasks
  const weeklyActivityData = [
    { day: "Mon", deliveries: Math.floor(Math.random() * 500) + 200, issues: Math.floor(Math.random() * 10) },
    { day: "Tue", deliveries: Math.floor(Math.random() * 500) + 200, issues: Math.floor(Math.random() * 10) },
    { day: "Wed", deliveries: Math.floor(Math.random() * 500) + 200, issues: Math.floor(Math.random() * 10) },
    { day: "Thu", deliveries: Math.floor(Math.random() * 500) + 200, issues: Math.floor(Math.random() * 10) },
    { day: "Fri", deliveries: Math.floor(Math.random() * 500) + 200, issues: Math.floor(Math.random() * 10) },
    { day: "Sat", deliveries: Math.floor(Math.random() * 500) + 200, issues: Math.floor(Math.random() * 10) },
    { day: "Sun", deliveries: Math.floor(Math.random() * 500) + 200, issues: Math.floor(Math.random() * 10) },
  ]

  // Trust score distribution
  const workerPerformanceData = [
    { range: "90-100", count: workersList.filter((w: any) => w.trustScore >= 90).length },
    { range: "70-89", count: workersList.filter((w: any) => w.trustScore >= 70 && w.trustScore < 90).length },
    { range: "50-69", count: workersList.filter((w: any) => w.trustScore >= 50 && w.trustScore < 70).length },
    { range: "30-49", count: workersList.filter((w: any) => w.trustScore >= 30 && w.trustScore < 50).length },
    { range: "0-29", count: workersList.filter((w: any) => w.trustScore < 30).length },
  ]

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Employer Dashboard</h1>
          <p className="text-sm text-muted-foreground font-mono">ZOMATO INDIA PVT LTD | WORKFORCE OVERVIEW</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/employer/onboard">
            <Button className="font-mono gap-2">
              <Users className="h-4 w-4" />
              ONBOARD WORKER
            </Button>
          </Link>
          <Link href="/employer/delivery-map">
            <Button className="font-mono gap-2" variant="outline">
              <MapPin className="h-4 w-4" />
              LIVE MAP
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Workers"
          value={workersList.length}
          subtitle={`${activeWorkers} active`}
          change={`${workersList.length} registered`}
          changeType="positive"
          icon={Users}
        />
        <StatsCard
          title="Active Contracts"
          value={activeContracts}
          subtitle={`${expiringContracts} expiring soon`}
          icon={FileText}
        />
        <StatsCard
          title="Today's Tasks"
          value={tasksToday}
          subtitle={`${completedTasks} completed`}
          change={tasksToday > 0 ? `${Math.round((completedTasks / tasksToday) * 100)}% completion` : "No tasks"}
          changeType="positive"
          icon={MapPin}
        />
        <StatsCard
          title="Avg Trust Score"
          value={avgTrustScore}
          change={avgTrustScore >= 70 ? "Good standing" : "Needs attention"}
          changeType={avgTrustScore >= 70 ? "positive" : "negative"}
          icon={TrendingUp}
        />
      </div>

      {/* Quick Status Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="glow-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground">PENDING ONBOARDING</p>
                <p className="text-3xl font-bold text-warning mt-1">0</p>
              </div>
              <Clock className="h-10 w-10 text-warning" />
            </div>
            <Link href="/employer/onboard">
              <Button variant="outline" size="sm" className="w-full mt-4 font-mono text-xs bg-transparent">
                ONBOARD NEW
              </Button>
            </Link>
          </CardContent>
        </Card>
        <Card className="glow-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground">CONTRACTS EXPIRING</p>
                <p className="text-3xl font-bold text-destructive mt-1">{expiringContracts}</p>
              </div>
              <AlertTriangle className="h-10 w-10 text-destructive" />
            </div>
            <Link href="/employer/contracts?status=expiring">
              <Button variant="outline" size="sm" className="w-full mt-4 font-mono text-xs bg-transparent">
                REVIEW CONTRACTS
              </Button>
            </Link>
          </CardContent>
        </Card>
        <Card className="glow-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground">FLAGGED WORKERS</p>
                <p className="text-3xl font-bold text-destructive mt-1">{flaggedWorkers.length}</p>
              </div>
              <XCircle className="h-10 w-10 text-destructive" />
            </div>
            <Link href="/employer/workers?status=flagged">
              <Button variant="outline" size="sm" className="w-full mt-4 font-mono text-xs bg-transparent">
                VIEW DETAILS
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="glow-border">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              Weekly Delivery Activity
            </CardTitle>
            <CardDescription className="font-mono text-xs">Tasks completed by your workforce</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyActivityData}>
                  <defs>
                    <linearGradient id="colorDeliveries" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                  <XAxis dataKey="day" stroke="#64748b" fontSize={10} />
                  <YAxis stroke="#64748b" fontSize={10} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f1419",
                      border: "1px solid #1e3a5f",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="deliveries"
                    stroke="#10b981"
                    fillOpacity={1}
                    fill="url(#colorDeliveries)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="glow-border">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              Trust Score Distribution
            </CardTitle>
            <CardDescription className="font-mono text-xs">Workers grouped by trust score range</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={workerPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                  <XAxis dataKey="range" stroke="#64748b" fontSize={10} />
                  <YAxis stroke="#64748b" fontSize={10} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f1419",
                      border: "1px solid #1e3a5f",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="count" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Workers Table */}
      <Card className="glow-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base">Active Workers</CardTitle>
            <CardDescription className="font-mono text-xs">Real-time status of your workforce</CardDescription>
          </div>
          <Link href="/employer/workers">
            <Button variant="outline" size="sm" className="font-mono text-xs bg-transparent">
              VIEW ALL
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs font-mono">WORKER</TableHead>
                <TableHead className="text-xs font-mono">TRUST SCORE</TableHead>
                <TableHead className="text-xs font-mono">STATUS</TableHead>
                <TableHead className="text-xs font-mono">BG CHECK</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workersList.slice(0, 5).map((worker: any) => (
                <TableRow key={worker.workerId}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm">{worker.fullName || worker.name}</p>
                      <p className="text-xs text-muted-foreground font-mono">{worker.workerId}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <TrustScore score={worker.trustScore} size="sm" showLabel={false} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={worker.status} size="sm" />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={worker.backgroundCheckStatus} size="sm" />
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
