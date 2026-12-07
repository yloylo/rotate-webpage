const p = new URLSearchParams(location.search);
const f = document.getElementById("f");
f.src = p.get("u") || "https://www.tiktok.com/foryou";
const modes = [90, 180, -90];
let deg = Number(p.get("deg") || 90);
if (!modes.includes(deg)) deg = 90;
const apply = () => {
  const sideways = deg !== 180;
  f.style.width = sideways ? "100vh" : "100vw";
  f.style.height = sideways ? "100vw" : "100vh";
  f.style.transform = `translate(-50%,-50%) rotate(${deg}deg)`;
  const q = new URLSearchParams(location.search); q.set("deg", deg);
  history.replaceState(null, "", "?" + q.toString());
};
apply();
document.getElementById("flip").onclick = () => { deg = modes[(modes.indexOf(deg) + 1) % modes.length]; apply(); };
document.getElementById("fs").onclick = () => {
  document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
};
