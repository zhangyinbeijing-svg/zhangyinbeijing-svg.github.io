const wait = ms => new Promise(s => setTimeout(s, ms));
const $ = sel => document.querySelector(sel);
const r = {};

// 导览图 → 放大到某比例 → 记位置 → 点热点 → 返回 → 对比
$('#mapMini').click(); await wait(400);
const st = document.getElementById('zStage');
document.getElementById('zIn').click();
document.getElementById('zIn').click();
await wait(300);
const snap = { s: window.zS, sl: st.scrollLeft, st: st.scrollTop };
document.querySelector('.z-pin').click(); await wait(400);
history.back(); await wait(600);
r.restored = { s: window.zS, sl: st.scrollLeft, st: st.scrollTop };
r.same = Math.abs(r.restored.s - snap.s) < 0.001
  && Math.abs(r.restored.sl - snap.sl) <= 2
  && Math.abs(r.restored.st - snap.st) <= 2;
r.zoomOn = $('#zoom').classList.contains('on');

// 详情内切标签应换音频
history.forward(); await wait(500);
const s1 = document.getElementById('au').getAttribute('src');
document.querySelectorAll('.tab')[2].click(); await wait(300);
const s2 = document.getElementById('au').getAttribute('src');
r.tabSwitchAudio = s1 !== s2;
r.tabPane = $('#paneLegend').classList.contains('on');

return JSON.stringify(r);
