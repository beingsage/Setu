"use client"

import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trash, PlusCircle, UploadCloud } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function BulkOnboardPage() {
  const [rows, setRows] = useState([{ fullName: "", email: "", phone: "" }])
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const fileInputRef = React.useRef<HTMLInputElement | null>(null)

  const registerAll = async () => {
    setLoading(true)
    try {
      for (const r of rows) {
        // Basic validation
        if (!r.email || !r.fullName) {
          toast({ title: 'Skipped', description: `Missing name/email for a row`, })
          continue
        }
        try {
          const res = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: r.email, password: 'demo-pass', name: r.fullName }),
          })
          const json = await res.json()
          if (res.ok) toast({ title: 'Registered', description: `${r.fullName} registered` })
          else toast({ title: 'Failed', description: json?.error || 'Registration failed' })
        } catch (er) {
          toast({ title: 'Error', description: 'Network error' })
        }
      }
    } finally {
      setLoading(false)
    }
  }

  const validateRows = () => {
    const invalid = rows.filter(r => !r.email || !r.fullName)
    if (invalid.length) toast({ title: 'Validation failed', description: `${invalid.length} invalid rows` })
    else toast({ title: 'Validation passed', description: 'All rows look good' })
  }

  const addRow = () => setRows((r) => [...r, { fullName: "", email: "", phone: "" }])
  const removeRow = (i: number) => setRows((r) => r.filter((_, idx) => idx !== i))
  const updateCell = (i: number, key: keyof typeof rows[0], value: string) =>
    setRows((r) => r.map((row, idx) => (idx === i ? { ...row, [key]: value } : row)))

  return (
    <main className="container py-16 min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-primary-foreground mb-8">Bulk Onboard</h1>
        <p className="muted text-center text-sm mb-6">Upload CSV / Excel or edit rows below to register multiple workers</p>

        <Card className="app-card">
          <CardHeader>
            <CardTitle>Upload / Paste</CardTitle>
            <CardDescription>CSV or XLSX files are accepted. Use headers like name, email, phone, city, pincode</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0]
                  if (!f) return
                  const text = await f.text()
                  const lines = text.split(/\r?\n/).filter(Boolean)
                  const headers = lines.shift()?.split(",").map(h => h.trim().toLowerCase()) || []
                  const parsed = lines.map(l => {
                    const cols = l.split(",")
                    const obj: any = {}
                    headers.forEach((h, i) => obj[h] = (cols[i] || '').trim())
                    return { fullName: obj.name || obj.fullname || '', email: obj.email || '', phone: obj.phone || '' }
                  })
                  setRows(r => [...r, ...parsed])
                  toast({ title: 'File uploaded', description: `${parsed.length} rows added` })
                }}
              />
              <Button className="btn btn-outline flex items-center" onClick={() => fileInputRef.current?.click()}>
                <UploadCloud className="mr-2" /> Choose File
              </Button>
              <Button className="btn btn-primary" onClick={() => {
                const csv = window.prompt('Paste CSV here (header: name,email,phone)')
                if (!csv) return
                const lines = csv.split(/\r?\n/).filter(Boolean)
                const headers = lines.shift()?.split(",").map(h => h.trim().toLowerCase()) || []
                const parsed = lines.map(l => {
                  const cols = l.split(",")
                  const obj: any = {}
                  headers.forEach((h, i) => obj[h] = (cols[i] || '').trim())
                  return { fullName: obj.name || obj.fullname || '', email: obj.email || '', phone: obj.phone || '' }
                })
                setRows(r => [...r, ...parsed])
                toast({ title: 'CSV pasted', description: `${parsed.length} rows added` })
              }}>Paste CSV</Button>
              <Button className="btn btn-outline" onClick={() => addRow()}>Add Row</Button>
            </div>
          </CardContent>
        </Card>

        <section className="mt-8">
          <Table className="app-table">
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Pincode</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row, idx) => (
                <TableRow key={idx}>
                  <TableCell>
                    <Input
                      value={row.fullName}
                      onChange={(e) => updateCell(idx, "fullName", e.target.value)}
                      placeholder="Enter name"
                      className="app-input"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      value={row.email}
                      onChange={(e) => updateCell(idx, "email", e.target.value)}
                      placeholder="Enter email"
                      className="app-input"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      value={row.phone}
                      onChange={(e) => updateCell(idx, "phone", e.target.value)}
                      placeholder="Enter phone"
                      className="app-input"
                    />
                  </TableCell>
                  <TableCell>
                    <Select>
                      <SelectTrigger className="app-input">
                        <SelectValue placeholder="Select city" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="South Delhi">South Delhi</SelectItem>
                        <SelectItem value="West Delhi">West Delhi</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Input
                      value={row.pincode}
                      onChange={(e) => updateCell(idx, "pincode", e.target.value)}
                      placeholder="Enter pincode"
                      className="app-input"
                    />
                  </TableCell>
                  <TableCell>
                    <Button className="btn btn-outline text-red-500" onClick={() => removeRow(idx)}>
                      <Trash />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>

        <div className="flex justify-end space-x-4 mt-8">
          <Button className="btn btn-primary" onClick={registerAll} disabled={loading}>{loading ? 'Registering...' : 'Register All'}</Button>
          <Button className="btn btn-outline" onClick={validateRows}>Validate</Button>
        </div>
      </div>
    </main>
  )
}
