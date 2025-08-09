import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const distDir = path.join(__dirname, '../dist')

// Read the dist directory
fs.readdirSync(distDir).forEach((file) => {
  if (file.endsWith('.js')) {
    const oldPath = path.join(distDir, file)
    const newPath = path.join(distDir, file.replace('.js', '.cjs'))
    fs.renameSync(oldPath, newPath)
  }
})
