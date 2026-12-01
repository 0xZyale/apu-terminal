import { readFileSync } from 'fs'
import { execSync } from 'child_process'

// Read all project files (excluding git/node_modules/.next)
const ignoreDirs = new Set(['.git', 'node_modules', '.next'])
const files = execSync('find . -not -path \\*/.git/\\* -not -path \\*/node_modules/\\* -not -path \\*/.next/\\* -not -name package-lock.json -not -name \\*.ico -type f', { cwd: process.cwd() })
  .toString().trim().split('\n')

const fileEntries = files.map(f => {
  const data = readFileSync(f)
  return {
    file: f.startsWith('./') ? f.slice(2) : f,
    data: data.toString('base64'),
    encoding: 'base64',
  }
})

const payload = {
  name: 'apu-terminal',
  project: 'apu-terminal',
  files: fileEntries,
  projectSettings: {
    framework: 'nextjs',
    buildCommand: 'next build',
  },
  target: 'production',
}

// Write payload to a temp file
const tmpFile = '/tmp/vercel-deploy-payload.json'
require('fs').writeFileSync(tmpFile, JSON.stringify(payload))

console.log(`Payload file written: ${tmpFile}`)
console.log(`File count: ${fileEntries.length}`)
console.log('Run: npx vercel api /v13/deployments --method POST --input ' + tmpFile + ' --scope 0xzyales-projects')