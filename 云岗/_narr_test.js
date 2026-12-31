(async()=>{
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  await sleep(400);
  openDetail("c05");
  await sleep(500);
  document.getElementById("dBar").classList.add("playing");
  await sleep(300);
  const n=document.getElementById("narrImg");
  const bar=document.getElementById("dBar").getBoundingClientRect();
  return JSON.stringify({
    narrLoaded: n.complete && n.naturalWidth>0,
    narrW: n.naturalWidth,
    barH: Math.round(bar.height),
    barTop: Math.round(bar.top),
    playing: document.getElementById("dBar").classList.contains("playing"),
    subText: document.getElementById("barSub").textContent
  });
})()
