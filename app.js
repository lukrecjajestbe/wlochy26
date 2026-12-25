const views = [...document.querySelectorAll("[data-view]")];
const links = [...document.querySelectorAll("nav a")];
const ids = links.map((a) => a.hash.slice(1));

function today() {
  const now = new Date();
  const id = `d${now.getDate()}`;
  const onTrip = now.getFullYear() === 2026 && now.getMonth() === 11;
  return onTrip && ids.includes(id) ? id : "plan";
}

function show() {
  const wanted = location.hash.slice(1);
  const id = ids.includes(wanted) ? wanted : today();
  views.forEach((v) => v.classList.toggle("on", v.dataset.view === id));
  links.forEach((a, i) => {
    if (ids[i] === id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (matchMedia("(max-width: 700px)").matches) scrollTo(0, 0);
}

document.documentElement.classList.add("js");
addEventListener("hashchange", show);
show();

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(console.warn);
