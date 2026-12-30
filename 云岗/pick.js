const fs = require('fs');
const html = fs.readFileSync('D:/项目/云岗/云冈石窟导览.html', 'utf8');
const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
let out = '', m, n = 0;
while ((m = re.exec(html))) { out += m[1] + '\n;\n'; n++; }
fs.writeFileSync('D:/项目/云岗/_inline.js', out);
console.log('inline scripts:', n, 'chars:', out.length);
