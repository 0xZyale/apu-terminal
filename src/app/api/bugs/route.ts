import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const DATA_FILE = path.join(process.cwd(), 'data', 'bug-reports.json')

interface BugReportData {
  id: string
  title: string
  description: string
  screenshot?: string
  annotations: { x: number; y: number; text: string; author: string }[]
  status: 'open' | 'in-progress' | 'resolved'
  reporter: string
  timestamp: number
}

async function readBugs(): Promise<BugReportData[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return []
  }
}

async function writeBugs(bugs: BugReportData[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true })
  await fs.writeFile(DATA_FILE, JSON.stringify(bugs, null, 2), 'utf-8')
}

export async function GET() {
  const bugs = await readBugs()
  return NextResponse.json(bugs)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const bugs = await readBugs()
  const newBug: BugReportData = {
    id: `b-${Date.now()}`,
    title: body.title || 'Untitled Bug',
    description: body.description || '',
    screenshot: body.screenshot || undefined,
    annotations: body.annotations || [],
    status: 'open',
    reporter: body.reporter || 'solge',
    timestamp: Date.now(),
  }
  bugs.unshift(newBug)
  await writeBugs(bugs)
  return NextResponse.json(newBug, { status: 201 })
}

export async function PATCH(request: NextRequest) {
  const body = await request.json()
  const bugs = await readBugs()
  const idx = bugs.findIndex(b => b.id === body.id)
  if (idx === -1) {
    return NextResponse.json({ error: 'Bug not found' }, { status: 404 })
  }
  bugs[idx] = { ...bugs[idx], ...body }
  await writeBugs(bugs)
  return NextResponse.json(bugs[idx])
}