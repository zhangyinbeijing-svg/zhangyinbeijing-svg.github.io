(async()=>{
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  openDetail("c05");
  await sleep(600);
  document.getElementById("dBar").classList.add("playing");
  await sleep(700);
  const eq=document.querySelector(".narr-eq"), b=eq.getBoundingClientRect();
  const i=eq.querySelector("i");
  return JSON.stringify({eqOpacity:getComputedStyle(eq).opacity, eqRect:[Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)], barBarH:getComputedStyle(i).height, anim:getComputedStyle(i).animationName});
})()
