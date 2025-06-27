// obfuscate.js
const obfuscator = require('javascript-obfuscator');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, 'src');

function obfuscateFile(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  const obfuscatedCode = obfuscator.obfuscate(code, {
    compact: true,
    controlFlowFlattening: true,
    deadCodeInjection: true,
    stringArray: true,
    rotateStringArray: true,
    stringArrayEncoding: ['rc4'],
    stringArrayThreshold: 0.75,
  }).getObfuscatedCode();

  fs.writeFileSync(filePath, obfuscatedCode);
  console.log('✅ Obfuscated:', path.relative(inputDir, filePath));
}

function walkDir(currentPath) {
  const files = fs.readdirSync(currentPath);
  for (const file of files) {
    const fullPath = path.join(currentPath, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      walkDir(fullPath);
    } else if (/\.(js|ts)$/.test(file)) {
      obfuscateFile(fullPath);
    }
  }
}

walkDir(inputDir);
console.log('🎉 Obfuscation complete. Files rewritten to src/');
