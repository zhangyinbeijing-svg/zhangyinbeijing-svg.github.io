const wait = ms => new Promise(s => setTimeout(s, ms));
const $ = sel => document.querySelector(sel);
const stage = () => document.getElementById('zStage');
const sc = () => {
  const t = getComputedStyle(document.querySelector('.z-inner')).transform;
  const m = t.match(/matrix\(([-\d.]+)/);
  return m ? parseFloat(m[1]) : (t === 'none' ? 1 : NaN);
};
const r = {};

$('#mapMini').click(); await wait(400);
document.getElementById('zIn').click();
document.getElementById('zIn').click();
await wait(300);
const snap = { scale: sc(), sl: stage().scrollLeft, st: stage().scrollTop };
document.querySelector('.z-pin').click(); await wait(400);
history.back(); await wait(700);
const back = { scale: sc(), sl: stage().scrollLeft, st: stage().scrollTop };
r.snap = snap; r.back = back;
r.same = Math.abs(back.scale - snap.scale) < 0.002
  && Math.abs(back.sl - snap.sl) <= 2 && Math.abs(back.st - snap.st) <= 2;
return JSON.stringify(r);
