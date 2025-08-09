// Clean dist folder
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const distFolder = path.join(__dirname, '..', 'dist')
fs.rmSync(distFolder, { recursive: true, force: true })
