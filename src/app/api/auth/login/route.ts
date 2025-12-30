import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const DATA_PATH = path.join(process.cwd(), 'data')
const USERS_FILE = path.join(DATA_PATH, 'users.json')

async function readUsers() {
  try {
    const raw = await fs.promises.readFile(USERS_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch (e) {
    return []
  }
}

export async function POST(req: Request) {
  const body = await req.json()
  const { email, password } = body
  if (!email || !password) return NextResponse.json({ error: 'missing fields' }, { status: 400 })

  const users = await readUsers()
  const found = users.find((u: any) => u.email === email && u.password === password)
  if (!found) return NextResponse.json({ error: 'invalid credentials' }, { status: 401 })

  const userSafe = { ...found }
  delete (userSafe as any).password
  return NextResponse.json({ user: userSafe })
}
