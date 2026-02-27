const fs = require('fs');
const path = require('path');

const replacements = [
  { regex: /bg-\[#03080F\]/g, replacement: 'bg-slate-50' },
  { regex: /bg-\[rgba\(8,20,40,0\.6\)\]/g, replacement: 'bg-white shadow-sm' },
  { regex: /bg-\[rgba\(8,20,40,0\.55\)\]/g, replacement: 'bg-white shadow-sm' },
  { regex: /text-\[#00D4FF\]/g, replacement: 'text-blue-600' },
  { regex: /text-\[#4A7A9B\]/g, replacement: 'text-slate-500' },
  { regex: /text-\[#F0F8FF\]/g, replacement: 'text-slate-900' },
  { regex: /text-\[#FF9500\]/g, replacement: 'text-amber-500' },
  { regex: /text-\[#00FF88\]/g, replacement: 'text-emerald-500' },
  { regex: /text-\[#FF2D55\]/g, replacement: 'text-red-500' },
  { regex: /text-\[#FFD700\]/g, replacement: 'text-yellow-500' },
  { regex: /border-\[#00D4FF\]/g, replacement: 'border-blue-200' },
  { regex: /border-\[rgba\(0,212,255,0\.12\)\]/g, replacement: 'border-slate-200' },
  { regex: /border-\[rgba\(0,212,255,0\.1\)\]/g, replacement: 'border-slate-200' },
  { regex: /bg-\[rgba\(0,212,255,0\.05\)\]/g, replacement: 'bg-blue-50' },
  { regex: /bg-\[rgba\(0,212,255,0\.1\)\]/g, replacement: 'bg-blue-50' },
  { regex: /bg-\[rgba\(0,255,136,0\.1\)\]/g, replacement: 'bg-emerald-50' },
  { regex: /border-\[rgba\(0,255,136,0\.3\)\]/g, replacement: 'border-emerald-200' },
  { regex: /font-orbitron/g, replacement: 'font-semibold' },
  { regex: /font-sora/g, replacement: '' },
  { regex: /font-mono/g, replacement: 'font-medium text-sm' },
  { regex: /font-bebas/g, replacement: 'font-bold' },
  { regex: /glass-card/g, replacement: 'bg-white border border-slate-200 shadow-sm rounded-xl' },
  { regex: /input-cyan/g, replacement: 'bg-white border border-slate-300 text-slate-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors' },
  { regex: /btn-primary/g, replacement: 'bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors' },
  { regex: /glow-cyan|glow-red|glow-green|glow-orange|glow-gold/g, replacement: '' },
  { regex: /animate-blink|animate-pulse-ring|shield-glow|animate-count-up/g, replacement: '' },
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let originalContent = content;

      for (const { regex, replacement } of replacements) {
        content = content.replace(regex, replacement);
      }

      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated: ${fullPath}`);
      }
    }
  }
}

const srcPath = path.join(__dirname, 'src');
processDirectory(srcPath);
console.log('UI cleanup complete.');
