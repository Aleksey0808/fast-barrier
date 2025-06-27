const { execSync } = require('child_process');
const obfuscator = require('javascript-obfuscator');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, 'src');
const transpiledDir = path.join(__dirname, 'transpiled');

// Список файлов, которые нельзя обфусцировать
const skipFiles = [
  'index.js',
  'App.js',
  'app.config.js',
  'expo.config.js',
];

// 1. Очистить и пересоздать временную папку
fs.rmSync(transpiledDir, { recursive: true, force: true });
fs.mkdirSync(transpiledDir);

// 2. Babel-транспиляция
console.log('🔄 Transpiling with Babel...');
execSync(`npx babel ${inputDir} --out-dir ${transpiledDir} --extensions ".js,.jsx,.ts,.tsx"`);

// 3. Обфускация
const obfuscateFile = (filePath, relativePath) => {
  if (skipFiles.includes(relativePath.split(path.sep).join('/'))) {
    console.log('⏭️ Пропущено (важный файл):', relativePath);
    return;
  }

  const code = fs.readFileSync(filePath, 'utf8');
  const obfuscated = obfuscator.obfuscate(code, {
    compact: true,
    controlFlowFlattening: true,
    deadCodeInjection: true,
    stringArray: true,
    rotateStringArray: true,
    stringArrayEncoding: ['rc4'],
    stringArrayThreshold: 0.75,
  }).getObfuscatedCode();

  const outputPath = path.join(inputDir, relativePath);
  const outputFolder = path.dirname(outputPath);
  fs.mkdirSync(outputFolder, { recursive: true });
  fs.writeFileSync(outputPath, obfuscated);
  console.log('✅ Обфусцировано:', relativePath);
};

const walkDir = (dir, callback, relativeRoot = '') => {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const relPath = path.join(relativeRoot, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      walkDir(fullPath, callback, relPath);
    } else if (/\.js$/.test(file)) {
      callback(fullPath, relPath);
    }
  }
};

walkDir(transpiledDir, obfuscateFile);
console.log('🎉 Обфускация завершена без сбоев');
