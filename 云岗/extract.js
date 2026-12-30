const fs = require("fs");
let html = fs.readFileSync("云冈石窟导览.html", "utf8");
const start = html.indexOf("const IMG =");
const end = html.indexOf("/* ===================== 工具");
let code = html.slice(start, end);
const fn = new Function(code + "; return SPOTS;");
const SPOTS = fn();
const out = SPOTS.map(s => ({
  id: s.id, no: s.no, name: s.name,
  must: s.must.map(m => m[0] + "。" + m[1]).join(" "),
  intro: s.intro.join(" "),
  legend: s.legend.join(" ")
}));
fs.writeFileSync("_spoken.json", JSON.stringify(out, null, 1), "utf8");
let tot = 0;
out.forEach(o => { let n = 0; ["must","intro","legend"].forEach(k => { tot += o[k].length; n += o[k].length; });
  console.log(o.id.padEnd(9), o.must.length, o.intro.length, o.legend.length); });
console.log("TOTAL chars", tot, "clips", out.length*3);
