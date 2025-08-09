const fs = require('fs')
const path = require('path')

const distDir = path.join(__dirname, '../dist')

// Read the dist directory
fs.readdirSync(distDir).forEach((file) => {
  if (file.endsWith('.js')) {
    const sourcePath = path.join(distDir, file)
    const targetPath = path.join(distDir, file.replace('.js', '.cjs'))
    fs.copyFileSync(sourcePath, targetPath)
  }
})
