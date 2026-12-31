const wait = ms => new Promise(s => setTimeout(s, ms));
const $ = sel => document.querySelector(sel);
const r = {};

// 1. 列表 → 详情
$('.spot-card').click();
await wait(300);
r.openDetail = $('#detail').classList.contains('open') && !!history.state;
r.stateDetail = history.state && history.state.v;

// 2. 手势返回（等价 popstate）→ 应回到列表
history.back(); await wait(500);
r.backToList = !$('#detail').classList.contains('open') && !history.state;

// 3. 列表 → 导览图
$('#mapMini').click(); await wait(400);
r.openZoom = $('#zoom').classList.contains('on') && history.state && history.state.v === 'zoom';

// 4. 导览图点热点 → 详情
document.querySelector('.z-pin').click(); await wait(400);
r.detailFromMap = $('#detail').classList.contains('open') && history.state.v === 'detail';

// 5. 返回 → 应回到放大的导览图（且恢复缩放位置）
const before = window.__lastZoomSnap = null;
history.back(); await wait(500);
r.backToZoom = $('#zoom').classList.contains('on') && !$('#detail').classList.contains('open');

// 6. 再返回 → 回到列表
history.back(); await wait(500);
r.backToRoot = !$('#zoom').classList.contains('on') && !$('#detail').classList.contains('open');

return JSON.stringify(r);
