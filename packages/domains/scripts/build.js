import { build } from 'esbuild'
import fs from 'fs/promises'
import { glob } from 'glob'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = join(__dirname, '..')

async function cleanDist() {
  try {
    await fs.rm(join(ROOT_DIR, 'dist'), { recursive: true, force: true })
  } catch (error) {
    // Ignore if directory doesn't exist
  }
}

const commonConfig = {
  platform: 'node',
  target: 'node18',
  sourcemap: true,
  bundle: true,
  external: ['zod']
}

async function buildESM() {
  const entryPoints = await glob('src/**/*.ts', { cwd: ROOT_DIR })

  await build({
    ...commonConfig,
    entryPoints,
    outdir: 'dist',
    format: 'esm',
    outExtension: { '.js': '.js' }
  })
}

async function buildCJS() {
  const entryPoints = await glob('src/**/*.ts', { cwd: ROOT_DIR })

  await build({
    ...commonConfig,
    entryPoints,
    outdir: 'dist',
    format: 'cjs',
    outExtension: { '.js': '.cjs' }
  })
}

async function main() {
  await cleanDist()
  await Promise.all([buildESM(), buildCJS()])
}

main().catch(console.error)
