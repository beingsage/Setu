"use client"

import Link from "next/link"

export default function OldRoot() {
  return (
    <main className="container py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-2xl font-bold mb-4">This page has moved</h1>
        <p className="text-slate-300 mb-8">Use the header links or visit <Link href="/">Home</Link> to access the app.</p>
      </div>
    </main>
  )
}
