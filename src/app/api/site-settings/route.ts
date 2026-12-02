import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const DATA_FILE = path.join(process.cwd(), 'data', 'site-settings.json')

async function readSettings() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return null
  }
}

async function writeSettings(settings: unknown): Promise<boolean> {
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true })
    await fs.writeFile(DATA_FILE, JSON.stringify(settings, null, 2), 'utf-8')
    return true
  } catch {
    // Serverless filesystems are read-only; the client keeps its local copy.
    return false
  }
}

export async function GET() {
  const settings = await readSettings()
  return NextResponse.json({ settings })
}

export async function PUT(request: NextRequest) {
  const body = await request.json()
  const settings = {
    left: Array.isArray(body?.left) ? body.left : [],
    right: Array.isArray(body?.right) ? body.right : [],
    hideCoachPortfolio: body?.hideCoachPortfolio !== false,
    updatedAt: Date.now(),
    updatedBy: body?.updatedBy || 'coach',
  }
  const persisted = await writeSettings(settings)
  return NextResponse.json({ settings, persisted })
}
