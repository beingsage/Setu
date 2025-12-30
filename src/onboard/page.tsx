"use client"

import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { Search, UserPlus, CheckCircle, Clock, XCircle, FileText, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatusBadge } from "@/components/ui/status-badge"
import { TrustScore } from "@/components/ui/trust-score"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Pending onboarding requests
const pendingOnboarding = [
  {
    id: "OB-2024-001",
    workerId: "NWIR-2024-025567",
    name: "Suresh Yadav",
    phone: "+91 98123 45678",
    trustScore: 72,
    backgroundCheck: "cleared" as const,
    submittedDate: new Date("2024-12-10"),
    status: "pending_approval",
  },
  {
    id: "OB-2024-002",
    workerId: "NWIR-2024-028890",
    name: "Kavitha Menon",
    phone: "+91 87654 32198",
    trustScore: 85,
    backgroundCheck: "cleared" as const,
    submittedDate: new Date("2024-12-11"),
    status: "pending_approval",
  },
  {
    id: "OB-2024-003",
    workerId: "NWIR-2024-031223",
    name: "Rahul Verma",
    phone: "+91 76543 21098",
    trustScore: 45,
    backgroundCheck: "pending" as const,
    submittedDate: new Date("2024-12-11"),
    status: "pending_verification",
  },
]

export default function OnboardWorkerPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [workerFound, setWorkerFound] = useState<null | {
    workerId: string
    name: string
    trustScore: number
    backgroundCheck: string
    status: string
  }>(null)
  const [pendingRequests, setPendingRequests] = useState(pendingOnboarding)
  const { toast } = useToast()
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async () => {
    if (!searchQuery) return
    setIsSearching(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (searchQuery.toUpperCase().includes("NWIR")) {
      setWorkerFound({
        workerId: searchQuery.toUpperCase(),
        name: "Demo Worker",
        trustScore: 78,
        backgroundCheck: "cleared",
        status: "active",
      })
    } else {
      setWorkerFound(null)
    }
    setIsSearching(false)
  }

  const handleOnboard = async () => {
    if (!workerFound) return
    // Simulate an API call and update local state
    await new Promise((r) => setTimeout(r, 700))
    toast({ title: "Worker onboarded", description: `${workerFound.name} added to your organization` })
    setWorkerFound(null)
  }

  const handleInitiateOnboarding = async () => {
    if (!workerFound) return
    await new Promise((r) => setTimeout(r, 700))
    const newReq = {
      id: `OB-${Date.now()}`,
      workerId: workerFound.workerId,
      name: workerFound.name,
      phone: "+91 00000 00000",
      trustScore: workerFound.trustScore,
      backgroundCheck: workerFound.backgroundCheck as const,
      submittedDate: new Date(),
      status: "pending_approval",
    }
    setPendingRequests((p) => [newReq, ...p])
    toast({ title: "Onboarding initiated", description: `Request ${newReq.id} created` })
  }

  const handleApprove = async (id: string) => {
    await new Promise((r) => setTimeout(r, 500))
    setPendingRequests((p) => p.filter((req) => req.id !== id))
    toast({ title: "Approved", description: `Request ${id} approved` })
  }

  const handleReject = async (id: string) => {
    await new Promise((r) => setTimeout(r, 500))
    setPendingRequests((p) => p.filter((req) => req.id !== id))
    toast({ title: "Rejected", description: `Request ${id} rejected` })
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Onboard Worker</h1>
        <p className="text-sm text-muted-foreground font-mono">ADD EXISTING WORKERS TO YOUR ORGANIZATION</p>
      </div>

      <Tabs defaultValue="search">
        <TabsList>
          <TabsTrigger value="search" className="font-mono text-xs">
            SEARCH WORKER
          </TabsTrigger>
          <TabsTrigger value="pending" className="font-mono text-xs">
            PENDING ({pendingRequests.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="search" className="mt-6">
          {/* Search Section */}
          <Card className="glow-border">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Search className="h-4 w-4 text-primary" />
                Find Worker in NWIR
              </CardTitle>
              <CardDescription className="font-mono text-xs">
                Search by Worker ID to add an existing registered worker to your organization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Input
                    placeholder="Enter Worker ID (e.g., NWIR-2024-XXXXXX)"
                    className="bg-muted border-border font-mono"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
                <Button className="font-mono gap-2" onClick={handleSearch} disabled={isSearching}>
                  {isSearching ? (
                    <>
                      <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      SEARCHING...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4" />
                      SEARCH
                    </>
                  )}
                </Button>
              </div>

              {workerFound && (
                <div className="mt-6 p-6 rounded-lg border border-success/30 bg-success/10">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-success/20 flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-success" />
                      </div>
                      <div>
                        <p className="font-semibold text-lg">{workerFound.name}</p>
                        <p className="font-mono text-sm text-muted-foreground">{workerFound.workerId}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <div>
                            <p className="text-xs text-muted-foreground">Trust Score</p>
                            <TrustScore score={workerFound.trustScore} size="sm" showLabel={false} />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Background</p>
                            <StatusBadge status={workerFound.backgroundCheck as "cleared"} size="sm" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <Button className="font-mono gap-2" onClick={handleOnboard}>
                      <UserPlus className="h-4 w-4" />
                      ONBOARD
                    </Button>
                  </div>
                </div>
              )}

              {searchQuery && !workerFound && !isSearching && (
                <div className="mt-6 p-6 rounded-lg border border-destructive/30 bg-destructive/10">
                  <div className="flex items-center gap-4">
                    <XCircle className="h-10 w-10 text-destructive" />
                    <div>
                      <p className="font-semibold">Worker Not Found</p>
                      <p className="text-sm text-muted-foreground">
                        No worker found with ID &quot;{searchQuery}&quot;. Please verify the ID or register the worker
                        first.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Onboarding Form */}
          <Card className="glow-border mt-6">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                Onboarding Details
              </CardTitle>
              <CardDescription className="font-mono text-xs">
                Configure role and contract details for the worker
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-mono uppercase">Assigned Role</Label>
                  <Select>
                    <SelectTrigger className="bg-muted border-border">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="delivery_partner">Delivery Partner</SelectItem>
                      <SelectItem value="senior_delivery">Senior Delivery Partner</SelectItem>
                      <SelectItem value="warehouse">Warehouse Associate</SelectItem>
                      <SelectItem value="team_lead">Team Lead</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-mono uppercase">Operating Zone</Label>
                  <Select>
                    <SelectTrigger className="bg-muted border-border">
                      <SelectValue placeholder="Select zone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="north_delhi">North Delhi</SelectItem>
                      <SelectItem value="south_delhi">South Delhi</SelectItem>
                      <SelectItem value="central_delhi">Central Delhi</SelectItem>
                      <SelectItem value="east_delhi">East Delhi</SelectItem>
                      <SelectItem value="west_delhi">West Delhi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-mono uppercase">Contract Duration</Label>
                  <Select>
                    <SelectTrigger className="bg-muted border-border">
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3_months">3 Months</SelectItem>
                      <SelectItem value="6_months">6 Months</SelectItem>
                      <SelectItem value="1_year">1 Year</SelectItem>
                      <SelectItem value="2_years">2 Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-mono uppercase">Start Date</Label>
                  <Input type="date" className="bg-muted border-border" />
                </div>
              </div>
              <div className="mt-6">
                <Button className="font-mono gap-2" disabled={!workerFound} onClick={handleInitiateOnboarding}>
                  INITIATE ONBOARDING
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="mt-6">
          <Card className="glow-border">
            <CardHeader>
              <CardTitle className="text-base">Pending Onboarding Requests</CardTitle>
              <CardDescription className="font-mono text-xs">
                Workers awaiting approval to join your organization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs font-mono">REQUEST ID</TableHead>
                    <TableHead className="text-xs font-mono">WORKER</TableHead>
                    <TableHead className="text-xs font-mono">TRUST SCORE</TableHead>
                    <TableHead className="text-xs font-mono">BG CHECK</TableHead>
                    <TableHead className="text-xs font-mono">SUBMITTED</TableHead>
                    <TableHead className="text-xs font-mono">ACTIONS</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-mono text-xs text-primary">{request.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-sm">{request.name}</p>
                          <p className="text-xs text-muted-foreground font-mono">{request.workerId}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <TrustScore score={request.trustScore} size="sm" showLabel={false} />
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={request.backgroundCheck} size="sm" />
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {request.submittedDate.toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {request.backgroundCheck === "cleared" ? (
                            <>
                              <Button size="sm" className="gap-1 font-mono text-xs" onClick={() => handleApprove(request.id)}>
                                <CheckCircle className="h-3 w-3" />
                                APPROVE
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="gap-1 font-mono text-xs text-destructive bg-transparent"
                                onClick={() => handleReject(request.id)}
                              >
                                <XCircle className="h-3 w-3" />
                                REJECT
                              </Button>
                            </>
                          ) : (
                            <span className="flex items-center gap-1 text-xs text-warning">
                              <Clock className="h-3 w-3" />
                              Awaiting BG Check
                            </span>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
