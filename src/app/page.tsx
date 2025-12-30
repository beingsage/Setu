import Link from "next/link"
import { cookies } from "next/headers"

export default function Home() {
  return (
    <main className="container py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">SecureGIG — Enterprise Panel</h1>
        <p className="text-slate-300 mb-8">Manage your workforce, contracts, and tasks. This local demo uses mock data stored in your browser.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/auth/login" className="bg-blue-600 hover:bg-blue-700 rounded-md py-3 px-4">Login</Link>
          <Link href="/auth/signup" className="bg-emerald-600 hover:bg-emerald-700 rounded-md py-3 px-4">Sign Up</Link>
          <Link href="/employer" className="bg-slate-700 hover:bg-slate-600 rounded-md py-3 px-4">Employer Area</Link>
        </div>

        <section className="mt-8 text-left text-sm text-slate-300">
          <h2 className="text-xl font-semibold mb-2">Local Demo Notes</h2>
          <ul className="list-disc pl-6">
         </ul>
        </section>
      </div>
    </main>
  )
}
