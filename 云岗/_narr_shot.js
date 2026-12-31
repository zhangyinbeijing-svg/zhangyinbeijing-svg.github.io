(async()=>{
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  document.getElementById("loader")&&document.getElementById("loader").remove();
  await sleep(300);
  openDetail("c05");
  await sleep(600);
  document.getElementById("dBar").classList.add("playing");
  await sleep(1500);
  return "ready";
})()
