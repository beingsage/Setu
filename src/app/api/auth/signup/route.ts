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

async function writeUsers(users: any[]) {
  await fs.promises.mkdir(DATA_PATH, { recursive: true })
  await fs.promises.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8')
}

export async function POST(req: Request) {
  const body = await req.json()
  const { email } = body
  if (!email) return NextResponse.json({ error: 'missing email' }, { status: 400 })

  const users = await readUsers()
  const exists = users.find((u: any) => u.email === email)
  if (exists) return NextResponse.json({ error: 'user exists' }, { status: 409 })

  const id = `U-${Date.now()}`
  const newUser = { id, ...body }
  users.push(newUser)
  await writeUsers(users)
  const userSafe = { ...newUser }
  delete (userSafe as any).password
  return NextResponse.json({ user: userSafe })
}
