#!/usr/bin/env node
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs'
import { execSync } from 'child_process'

const TEAM_ID = 'team_ww6KwFAy7QDUF4FTqqBeIrNE'
const PROJECT_NAME = 'apu-terminal'
const CWD = process.cwd()

// Ensure .next exists (build first)
if (!existsSync(CWD + '/.next')) {
  console.log('Building project first...')
  execSync('npx next build', { cwd: CWD, stdio: 'inherit' })
}

// Collect all project files (excluding .git, node_modules, .next internals)
const result = execSync(`
  find "${CWD}" -not -path '*/node_modules/*' -not -path '*/.git/*' -not -path '*/.next/cache/*' -not -name 'package-lock.json' -not -name '*.ico' -type f | sed "s|${CWD}/||"
`, { encoding: 'utf-8' })

const files = result.trim().split('\n').filter(Boolean)
console.log(`Found ${files.length} files to upload.`)

// Build file entries
const fileEntries = files.map(f => ({
  file: f,
  data: readFileSync(`${CWD}/${f}`).toString('base64'),
  encoding: 'base64',
}))

// Create deployment payload
const payload = {
  name: PROJECT_NAME,
  project: PROJECT_NAME,
  files: fileEntries,
  projectSettings: {
    framework: 'nextjs',
    buildCommand: 'next build',
  },
  target: 'production',
}

const tmpFile = '/tmp/apu-vercel-payload.json'
writeFileSync(tmpFile, JSON.stringify(payload))
console.log(`Payload written to ${tmpFile} (${(JSON.stringify(payload).length / 1024).toFixed(0)}KB)`)

// Deploy using Vercel CLI with team scope
try {
  execSync(
    `npx vercel api /v13/deployments --method POST --input "${tmpFile}" --scope 0xzyales-projects --team "${TEAM_ID}" --header "Content-Type: application/json"`,
    { cwd: CWD, stdio: 'inherit' }
  )
} catch (e) {
  console.error('Direct API call failed, trying CLI deploy...')
  try {
    execSync(
      `npx vercel deploy --cwd "${CWD}" --prod --yes --scope 0xzyales-projects --team "${TEAM_ID}"`,
      { cwd: CWD, stdio: 'inherit' }
    )
  } catch (e2) {
    console.error('CLI deploy also failed:', e2.message)
  }
}