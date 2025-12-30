import { NextResponse } from "next/server"
import { mockWorkers, mockOnboardingRequests, mockContracts } from "@/lib/mock-data"
import * as XLSX from "xlsx"

type Item = {
  fullName: string
  email: string
  phone?: string
  dateOfBirth?: string
  gender?: string
  city?: string
  state?: string
  pincode?: string
}

function makeWorkerId() {
  return `NWIR-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`
}

export async function POST(req: Request) {
  try {
    const url = new URL(req.url)
    const parseOnly = url.searchParams.get("parseOnly") === "1"

    const contentType = req.headers.get("content-type") || ""
    let items: Item[] = []

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData()
      const f = form.get("file") as any
      if (!f) return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 })
      const buf = await f.arrayBuffer()
      const wb = XLSX.read(buf, { type: "array" })
      const first = wb.SheetNames[0]
      const json: any[] = XLSX.utils.sheet_to_json(wb.Sheets[first], { defval: "" })
      items = json.map((r) => ({
        workerId: r.workerId ?? r.workerID ?? r.id ?? "",
        fullName: r.name ?? r.fullName ?? r.full_name ?? r[Object.keys(r)[0]] ?? "",
        email: r.email ?? r.Email ?? r.emailAddress ?? "",
        phone: r.phone ?? r.phoneNumber ?? r.mobile ?? "",
        dateOfBirth: r.dateOfBirth ?? r.dob ?? "",
        gender: r.gender ?? "",
        city: r.city ?? "",
        state: r.state ?? "",
        pincode: r.pincode ?? r.pin ?? "",
        role: r.role ?? r.Role ?? "",
        zone: r.zone ?? r.Zone ?? "",
        duration: r.duration ?? r.Duration ?? "",
        startDate: r.startDate ?? r.StartDate ?? "",
      }))

      if (parseOnly) {
        return NextResponse.json({ success: true, data: { parsed: items, count: items.length } })
      }
    } else {
      const body = await req.json()
      items = body?.items ?? []
    }

    const errors: { index: number; message: string }[] = []
    const createdWorkers: any[] = []
    const onboarded: any[] = []

    items.forEach((it, idx) => {
      if (!it.fullName || !it.email) {
        errors.push({ index: idx, message: "Name and email are required" })
        return
      }

      let existing = undefined as any
      if ((it as any).workerId) {
        existing = mockWorkers.find((w) => ((w as any).workerId || "") === (it as any).workerId)
      }
      if (!existing && it.email) {
        existing = mockWorkers.find((w) => ((w as any).email || "") .toLowerCase() === it.email.toLowerCase())
      }

      let worker: any
      if (existing) {
        worker = existing
      } else {
        // create worker
        worker = {
          workerId: makeWorkerId(),
          userId: `usr_${Math.random().toString(36).slice(2, 10)}`,
          fullName: it.fullName,
          dateOfBirth: it.dateOfBirth ?? "",
          gender: (it.gender as any) ?? "Other",
          phone: it.phone ?? "",
          email: it.email,
          address: "",
          city: it.city ?? "",
          state: it.state ?? "",
          pincode: it.pincode ?? "",
          trustScore: 50,
          operationalClearanceLevel: 1,
          status: "active",
          backgroundCheckStatus: Math.random() > 0.1 ? "cleared" : "pending",
          policeVerificationStatus: "pending",
          deviceIds: [],
          employerIds: ["emp_001"],
          totalDeliveries: 0,
          avgRating: 0,
          totalComplaints: 0,
          totalIncidents: 0,
          geofenceViolations: 0,
          trainingCompleted: false,
          trainingDate: undefined,
          bankAccountVerified: false,
          panVerified: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        ;(mockWorkers as any).push(worker)
        createdWorkers.push(worker)
      }

      // create onboarding request similar to single user flow
      const onboard = {
        id: `OB-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
        workerId: worker.workerId,
        name: worker.fullName,
        phone: worker.phone,
        trustScore: worker.trustScore ?? 50,
        backgroundCheck: worker.backgroundCheckStatus ?? "pending",
        submittedDate: new Date(),
        status: worker.backgroundCheckStatus === "cleared" ? "pending_approval" : "pending_verification",
        // onboarding details from row (if provided)
        role: (it as any).role ?? "delivery_partner",
        zone: (it as any).zone ?? "south_delhi",
        duration: (it as any).duration ?? "3_months",
        startDate: (function () {
          const val = (it as any).startDate
          if (!val) return new Date()
          if (typeof val === "number") {
            // Excel serial -> JS date
            const epoch = Math.round((val - 25569) * 86400 * 1000)
            return new Date(epoch)
          }
          const d = new Date(val)
          return isNaN(d.getTime()) ? new Date() : d
        })(),
      }
      mockOnboardingRequests.push(onboard as any)
      onboarded.push(onboard)
      // optionally add a contract record when approved later; for now we create a stub contract if bg cleared
      if (onboard.backgroundCheck === "cleared") {
        const con = {
          contractId: `con_${Math.random().toString(36).slice(2, 8)}`,
          workerId: worker.workerId,
          employerId: "emp_001",
          status: "active",
          startDate: new Date(),
        }
        mockContracts.push(con as any)
      }
    })

    return NextResponse.json({ success: true, data: { created: createdWorkers.length, onboarded, errors } })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: String(err?.message ?? err) }, { status: 500 })
  }
}
