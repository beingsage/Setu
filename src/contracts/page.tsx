"use client"

import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import {
  Search,
  Filter,
  Plus,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Download,
  MoreHorizontal,
  Eye,
  RefreshCw,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

const contractsData = [
  {
    contractId: "CON-2024-001234",
    workerId: "NWIR-2024-001234",
    workerName: "Rajesh Kumar",
    role: "Delivery Partner",
    status: "active" as const,
    startDate: new Date("2024-01-15"),
    endDate: new Date("2025-01-14"),
    signedHash: "sha256_abc123...",
  },
  {
    contractId: "CON-2024-001235",
    workerId: "NWIR-2024-005678",
    workerName: "Amit Sharma",
    role: "Delivery Partner",
    status: "suspended" as const,
    startDate: new Date("2024-03-20"),
    endDate: new Date("2025-03-19"),
    signedHash: "sha256_def456...",
  },
  {
    contractId: "CON-2024-001236",
    workerId: "NWIR-2024-009012",
    workerName: "Priya Singh",
    role: "Delivery Partner",
    status: "active" as const,
    startDate: new Date("2024-06-01"),
    endDate: new Date("2024-12-31"),
    signedHash: "sha256_ghi789...",
  },
  {
    contractId: "CON-2024-001237",
    workerId: "NWIR-2024-012345",
    workerName: "Mohammed Ali",
    role: "Senior Delivery Partner",
    status: "active" as const,
    startDate: new Date("2024-02-01"),
    endDate: new Date("2025-01-31"),
    signedHash: "sha256_jkl012...",
  },
  {
    contractId: "CON-2024-001238",
    workerId: "NWIR-2024-018901",
    workerName: "Vikram Patel",
    role: "Delivery Partner",
    status: "expired" as const,
    startDate: new Date("2023-12-01"),
    endDate: new Date("2024-11-30"),
    signedHash: "sha256_mno345...",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-success/20 text-success border-success/30"
    case "suspended":
      return "bg-warning/20 text-warning border-warning/30"
    case "expired":
      return "bg-muted text-muted-foreground border-border"
    case "terminated":
      return "bg-destructive/20 text-destructive border-destructive/30"
    default:
      return "bg-muted text-muted-foreground border-border"
  }
}

const getDaysRemaining = (endDate: Date) => {
  const today = new Date()
  const diffTime = endDate.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

export default function ContractsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [contracts, setContracts] = useState(contractsData)
  const [newWorkerId, setNewWorkerId] = useState("")
  const [newRole, setNewRole] = useState("")
  const [newStartDate, setNewStartDate] = useState("")
  const [newEndDate, setNewEndDate] = useState("")
  const { toast } = useToast()

  const stats = {
    total: contracts.length,
    active: contracts.filter((c) => c.status === "active").length,
    expiring: contracts.filter((c) => c.status === "active" && getDaysRemaining(c.endDate) <= 30).length,
    expired: contracts.filter((c) => c.status === "expired").length,
  }

  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch =
      contract.contractId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.workerId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.workerName.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || contract.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Contract Management</h1>
          <p className="text-sm text-muted-foreground font-mono">MANAGE WORKER CONTRACTS & AGREEMENTS</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="font-mono gap-2">
              <Plus className="h-4 w-4" />
              NEW CONTRACT
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create New Contract</DialogTitle>
              <DialogDescription>Issue a new contract for a registered worker</DialogDescription>
            </DialogHeader>
              <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="text-xs font-mono uppercase">Worker ID</Label>
                <Input value={newWorkerId} onChange={(e) => setNewWorkerId(e.target.value)} placeholder="NWIR-XXXX-XXXXXX" className="bg-muted border-border font-mono" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-mono uppercase">Role</Label>
                <Select value={newRole} onValueChange={(v) => setNewRole(v)}>
                  <SelectTrigger className="bg-muted border-border">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Delivery Partner">Delivery Partner</SelectItem>
                    <SelectItem value="Senior Delivery Partner">Senior Delivery Partner</SelectItem>
                    <SelectItem value="Warehouse Associate">Warehouse Associate</SelectItem>
                    <SelectItem value="BC Agent">BC Agent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-mono uppercase">Start Date</Label>
                  <Input type="date" value={newStartDate} onChange={(e) => setNewStartDate(e.target.value)} className="bg-muted border-border" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-mono uppercase">End Date</Label>
                  <Input type="date" value={newEndDate} onChange={(e) => setNewEndDate(e.target.value)} className="bg-muted border-border" />
                </div>
              </div>
              <Button className="w-full font-mono" onClick={() => {
                if (!newWorkerId) return toast({ title: 'Missing worker id', description: 'Please enter a worker id' })
                const id = `CON-${Date.now()}`
                const now = new Date()
                const start = newStartDate ? new Date(newStartDate) : now
                const end = newEndDate ? new Date(newEndDate) : new Date(now.getFullYear() + 1, now.getMonth(), now.getDate())
                const newContract = {
                  contractId: id,
                  workerId: newWorkerId,
                  workerName: 'Demo Worker',
                  role: newRole || 'Delivery Partner',
                  status: 'active',
                  startDate: start,
                  endDate: end,
                  signedHash: `sha256_${Math.random().toString(36).slice(2, 8)}`,
                }
                setContracts((c) => [newContract, ...c])
                toast({ title: 'Contract created', description: `${id} created for ${newWorkerId}` })
                setNewWorkerId('')
                setNewRole('')
                setNewStartDate('')
                setNewEndDate('')
              }}>GENERATE CONTRACT</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="glow-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground">TOTAL</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="glow-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground">ACTIVE</p>
                <p className="text-2xl font-bold text-success">{stats.active}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card className="glow-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground">EXPIRING</p>
                <p className="text-2xl font-bold text-warning">{stats.expiring}</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card className="glow-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground">EXPIRED</p>
                <p className="text-2xl font-bold text-destructive">{stats.expired}</p>
              </div>
              <XCircle className="h-8 w-8 text-destructive" />
            </div>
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
                placeholder="Search by Contract ID, Worker ID, or Name..."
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
                <SelectItem value="expired">Expired</SelectItem>
                <SelectItem value="terminated">Terminated</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="font-mono gap-2 bg-transparent" onClick={() => {
              import('@/lib/utils').then(({ downloadJson }) => downloadJson(contracts, `contracts-export.json`))
              toast({ title: 'Export started', description: 'Contracts export in progress' })
            }}>
              <Download className="h-4 w-4" />
              EXPORT
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Contracts Table */}
      <Card className="glow-border">
        <CardHeader>
          <CardTitle className="text-base">Contract Records</CardTitle>
          <CardDescription className="font-mono text-xs">
            Showing {filteredContracts.length} of {contracts.length} contracts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all" className="font-mono text-xs">
                ALL
              </TabsTrigger>
              <TabsTrigger value="active" className="font-mono text-xs">
                ACTIVE
              </TabsTrigger>
              <TabsTrigger value="expiring" className="font-mono text-xs">
                EXPIRING SOON
              </TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs font-mono">CONTRACT ID</TableHead>
                    <TableHead className="text-xs font-mono">WORKER</TableHead>
                    <TableHead className="text-xs font-mono">ROLE</TableHead>
                    <TableHead className="text-xs font-mono">STATUS</TableHead>
                    <TableHead className="text-xs font-mono">START DATE</TableHead>
                    <TableHead className="text-xs font-mono">END DATE</TableHead>
                    <TableHead className="text-xs font-mono">ACTIONS</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredContracts.map((contract) => {
                    const daysRemaining = getDaysRemaining(contract.endDate)
                    return (
                      <TableRow key={contract.contractId}>
                        <TableCell className="font-mono text-xs text-primary">{contract.contractId}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium text-sm">{contract.workerName}</p>
                            <p className="text-xs text-muted-foreground font-mono">{contract.workerId}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{contract.role}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase border rounded-md ${getStatusColor(contract.status)}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                contract.status === "active" ? "bg-success" : ""
                              } ${contract.status === "suspended" ? "bg-warning" : ""} ${contract.status === "expired" || contract.status === "terminated" ? "bg-muted-foreground" : ""}`}
                            />
                            {contract.status.toUpperCase()}
                          </span>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {contract.startDate.toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="text-xs">
                            <p>{contract.endDate.toLocaleDateString()}</p>
                            {contract.status === "active" && (
                              <p
                                className={`font-mono ${daysRemaining <= 30 ? "text-warning" : "text-muted-foreground"}`}
                              >
                                {daysRemaining > 0 ? `${daysRemaining} days left` : "Expired"}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => toast({ title: 'View Contract', description: `${contract.contractId}` })}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Contract
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => {
                                import('@/lib/utils').then(({ downloadJson }) => downloadJson(contract, `${contract.contractId}.json`))
                                toast({ title: 'Download started', description: `${contract.contractId} exported` })
                              }}>
                                <Download className="h-4 w-4 mr-2" />
                                Download PDF
                              </DropdownMenuItem>
                              {contract.status === "active" && daysRemaining <= 30 && (
                                <DropdownMenuItem onClick={() => {
                                  setContracts((prev) => prev.map((c) => c.contractId === contract.contractId ? { ...c, endDate: new Date(new Date(c.endDate).getFullYear() + 1, new Date(c.endDate).getMonth(), new Date(c.endDate).getDate()) } : c))
                                  toast({ title: 'Contract renewed', description: `${contract.contractId} extended by 1 year` })
                                }}>
                                  <RefreshCw className="h-4 w-4 mr-2" />
                                  Renew Contract
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive" onClick={() => {
                                setContracts((prev) => prev.map((c) => c.contractId === contract.contractId ? { ...c, status: 'terminated' } : c))
                                toast({ title: 'Contract terminated', description: `${contract.contractId} marked terminated` })
                              }}>
                                <XCircle className="h-4 w-4 mr-2" />
                                Terminate Contract
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="active">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs font-mono">CONTRACT ID</TableHead>
                    <TableHead className="text-xs font-mono">WORKER</TableHead>
                    <TableHead className="text-xs font-mono">ROLE</TableHead>
                    <TableHead className="text-xs font-mono">VALID UNTIL</TableHead>
                    <TableHead className="text-xs font-mono">ACTIONS</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredContracts
                    .filter((c) => c.status === "active")
                    .map((contract) => (
                      <TableRow key={contract.contractId}>
                        <TableCell className="font-mono text-xs text-primary">{contract.contractId}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium text-sm">{contract.workerName}</p>
                            <p className="text-xs text-muted-foreground font-mono">{contract.workerId}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{contract.role}</TableCell>
                        <TableCell className="text-xs">{contract.endDate.toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" className="gap-1 text-xs" onClick={() => toast({ title: 'View Contract', description: `${contract.contractId}` })}>
                            <Eye className="h-3 w-3" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="expiring">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs font-mono">CONTRACT ID</TableHead>
                    <TableHead className="text-xs font-mono">WORKER</TableHead>
                    <TableHead className="text-xs font-mono">EXPIRES IN</TableHead>
                    <TableHead className="text-xs font-mono">ACTIONS</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredContracts
                    .filter((c) => c.status === "active" && getDaysRemaining(c.endDate) <= 60)
                    .map((contract) => {
                      const daysRemaining = getDaysRemaining(contract.endDate)
                      return (
                        <TableRow key={contract.contractId}>
                          <TableCell className="font-mono text-xs text-primary">{contract.contractId}</TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium text-sm">{contract.workerName}</p>
                              <p className="text-xs text-muted-foreground font-mono">{contract.workerId}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span
                              className={`font-mono text-sm font-bold ${daysRemaining <= 30 ? "text-destructive" : "text-warning"}`}
                            >
                              {daysRemaining} days
                            </span>
                          </TableCell>
                          <TableCell>
                            <Button size="sm" className="gap-1 font-mono text-xs" onClick={() => {
                              setContracts((prev) => prev.map((c) => c.contractId === contract.contractId ? { ...c, endDate: new Date(new Date(c.endDate).getFullYear() + 1, new Date(c.endDate).getMonth(), new Date(c.endDate).getDate()) } : c))
                              toast({ title: 'Contract renewed', description: `${contract.contractId} extended by 1 year` })
                            }}>
                              <RefreshCw className="h-3 w-3" />
                              RENEW
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
