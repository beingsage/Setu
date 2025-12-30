import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// export function cn(...inputs: ClassValue[]) {
//   return twMerge(clsx(inputs))
// }

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ")
}


export function downloadJson(data: unknown, filename = "export.json") {
  const json = JSON.stringify(data, null, 2)
  const blob = new Blob([json], { type: "application/json" })
  downloadBlob(blob, filename)
}

function arrayToCsv(rows: Record<string, any>[]) {
  if (!rows || rows.length === 0) return ""
  const keys = Array.from(rows.reduce((acc, r) => {
    Object.keys(r).forEach((k) => acc.add(k))
    return acc
  }, new Set<string>()))

  const header = keys.join(",")
  const lines = rows.map((r) => keys.map((k) => {
    const v = r[k]
    if (v === null || v === undefined) return ""
    const s = typeof v === "object" ? JSON.stringify(v) : String(v)
    // escape quotes
    return `"${s.replace(/"/g, '""')}"`
  }).join(","))

  return [header, ...lines].join("\n")
}

export function downloadCsv(data: any, filename = "export.csv") {
  // If array of objects -> CSV, otherwise download JSON
  if (Array.isArray(data) && data.length > 0 && typeof data[0] === "object") {
    const csv = arrayToCsv(data)
    const blob = new Blob([csv], { type: "text/csv" })
    downloadBlob(blob, filename)
    return
  }

  // Otherwise fallback to JSON
  downloadJson(data, filename.replace(/\.csv$/, ".json"))
}

export function downloadBlob(blob: Blob, filename = "download.bin") {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
