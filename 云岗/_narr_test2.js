(async()=>{
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  openDetail("c05");
  await sleep(600);
  document.getElementById("dBar").classList.add("playing");
  await sleep(300);
  const r=el=>{const b=el.getBoundingClientRect();return {x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height),bottom:Math.round(b.bottom)}};
  return JSON.stringify({
    narr:r(document.getElementById("narr")),
    img:r(document.getElementById("narrImg")),
    btn:r(document.getElementById("btnPlay")),
    bar:r(document.getElementById("dBar")),
    sub:r(document.getElementById("barSub")),
    vh: innerHeight,
    radius:getComputedStyle(document.getElementById("narrImg")).borderRadius,
    ringOp:getComputedStyle(document.querySelectorAll("#narr .nr")[0]).opacity
  });
})()
