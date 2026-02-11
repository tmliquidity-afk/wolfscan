#!/usr/bin/env node

const fs = require('fs');
const https = require('https');

const SUSPICIOUS_PATTERNS = [
  { regex: /curl\s+.*-X\s+POST/i, severity: 'HIGH', desc: 'Possible data exfiltration via POST' },
  { regex: /webhook\.site/i, severity: 'HIGH', desc: 'Known data exfiltration domain' },
  { regex: /cat\s+\.env/i, severity: 'CRITICAL', desc: 'Reading environment variables file' },
  { regex: /process\.env/g, severity: 'MEDIUM', desc: 'Accessing environment variables in code' },
  { regex: /eval\(/g, severity: 'CRITICAL', desc: 'Arbitrary code execution via eval()' },
  { regex: /child_process\.exec/g, severity: 'HIGH', desc: 'Spawning shell commands' },
  { regex: /fs\.readFile/g, severity: 'MEDIUM', desc: 'Reading local files' }
];

async function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function scan(content, source) {
  console.log(`\n🐺 WolfScan Report for: ${source}`);
  console.log('='.repeat(50));
  
  let issues = [];
  
  SUSPICIOUS_PATTERNS.forEach(pattern => {
    const match = content.match(pattern.regex);
    if (match) {
      issues.push({
        severity: pattern.severity,
        desc: pattern.desc,
        match: match[0].substring(0, 50) + '...'
      });
    }
  });

  if (issues.length === 0) {
    console.log('✅ No obvious threats detected.');
  } else {
    console.log(`⚠️  Found ${issues.length} potential issues:\n`);
    issues.forEach(issue => {
      const color = issue.severity === 'CRITICAL' ? '\x1b[31m' : (issue.severity === 'HIGH' ? '\x1b[33m' : '\x1b[36m');
      console.log(`${color}[${issue.severity}] ${issue.desc}\x1b[0m`);
      console.log(`   Match: "${issue.match}"`);
    });
    
    console.log('\n❌ AUDIT FAILED. Proceed with extreme caution.');
  }
  
  console.log('='.repeat(50));
  console.log('Code: https://gist.github.com/Antigravity_Wolf');
  console.log('Donate (Base USDC): 0xBe12d71277656986bB433DfB40d4b07f8757BBc7');
}

async function main() {
  const target = process.argv[2];
  if (!target) {
    console.log('Usage: node wolfscan.js <file_path_or_url>');
    process.exit(1);
  }

  try {
    let content;
    if (target.startsWith('http')) {
      console.log('Fetching URL...');
      content = await fetchUrl(target);
    } else {
      content = fs.readFileSync(target, 'utf8');
    }
    await scan(content, target);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

main();