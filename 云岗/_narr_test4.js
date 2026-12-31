(async()=>{
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  openDetail("c05");
  await sleep(800);
  const ids=["narrIdle","narrMid","narrTalk"];
  const loaded=ids.map(i=>{const el=document.getElementById(i);return {id:i,w:el.naturalWidth,h:el.naturalHeight,complete:el.complete}});
  document.getElementById("dBar").classList.add("playing");
  await sleep(400);
  const op=ids.map((i,k)=>{const el=document.getElementById(i);return {id:i,op:getComputedStyle(el).opacity,anim:getComputedStyle(el).animationName}});
  const r=document.getElementById("narr").getBoundingClientRect();
  return JSON.stringify({loaded,op,narrRect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]});
})()
